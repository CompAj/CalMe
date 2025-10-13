import { View, Text, KeyboardAvoidingView, Platform, TouchableOpacity, TextInput, FlatList, ActivityIndicator } from 'react-native'
import React, { useState, useRef, useEffect } from 'react'
import { Ionicons } from '@expo/vector-icons'
import Item from '../../components/Item'
import ItemInfoModal from '../../components/modals/ItemInfoModal'
import { useAuthStore } from '../../store/authStore'
import { router } from 'expo-router'
export default function itemSelect() {
    const { apiToken } = useAuthStore();
    const [items, setItems] = useState([])
    const [searchData, setSearchData] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [currItem, setCurrItem] = useState({});
    const [pageNumber, setPageNumber] = useState(0);
    const canFetchMore = useRef(true);
    const debounceTimer = useRef(0);

    const fetchItems = async (page) => {
        if (isLoading) return;
        setIsLoading(true);

        try {
            const response = await fetch(`http://localhost:3000/api/items/search`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    search: searchData,
                    token: apiToken,
                    pageNumber: page,
                })
            });

            if (!response.ok) throw new Error(`HTTP Request Error, ${response.message}`);

            const data = await response.json();
            const foods = data.foods && data.foods.food ? data.foods.food : [];
            const itemToSet = Array.isArray(foods) ? foods : [foods];

            if (page === 0) {
                setItems(itemToSet);
            } else {
                setItems(prevItems => [...prevItems, ...itemToSet]);
            }

            if (data.foods && itemToSet.length < data.foods.max_results) {
                canFetchMore.current = false;
            } else {
                canFetchMore.current = true;
            }

        } catch (error) {
            console.log("Error in itemSelect", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }


        debounceTimer.current = setTimeout(() => {
            setPageNumber(0);
            fetchItems(0);
        }, 500);

        return () => {
            if (debounceTimer.current) {
                clearTimeout(debounceTimer.current);
            }
        };
    }, [searchData]);

    useEffect(() => {
        if (pageNumber > 0) {
            fetchItems(pageNumber);
        }
    }, [pageNumber]);

    const handleLoadMore = () => {
        if (!isLoading && canFetchMore.current) {
            setPageNumber(prevPageNumber => prevPageNumber + 1);
        }
    };

    const openItemInfo = (item) => {
        setCurrItem(item);
        setModalVisible(true);
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}>
            <View style={{ flex: 1 }} className='bg-white px-5'>
                <View className='w-full h-[80px] flex-row items-center gap-3'>
                    <TouchableOpacity onPress={() => { router.replace('create') }}>
                        <Ionicons name='close-outline' size={24} />
                    </TouchableOpacity>
                    <View className="flex-row items-center flex-1 border-[1px] py-2 px-2 rounded-full bg-white shadow-sm border-cal-text-muted">
                        <Ionicons name="search-outline" size={24} className="mr-2" />
                        <TextInput className="flex-1 font-bold "
                            placeholder='Search for your foods'
                            onChangeText={setSearchData}
                            value={searchData}
                        />
                    </View>
                    <TouchableOpacity className='p-2 bg-white shadow-sm rounded-full'>
                        <Ionicons name='add-outline' size={24} />
                    </TouchableOpacity>
                </View>

                <View className='flex-1 mb-2'>
                    {isLoading && items.length === 0 ? (<ActivityIndicator />) : (
                        <FlatList
                            onEndReached={handleLoadMore}
                            onEndReachedThreshold={0.5}
                            contentContainerStyle={{ gap: 10 }}
                            showsVerticalScrollIndicator={false}
                            className='flex-1'
                            data={items}
                            renderItem={({ item }) => {
                                return (
                                    <TouchableOpacity onPress={()=> {openItemInfo(item)}}>
                                        <Item item={item} type={"add"} />
                                    </TouchableOpacity>
                                )
                            }}
                            ListEmptyComponent={() => {
                                return (<View className='flex-1 justify-center items-center'><Text className='font-semibold color-cal-text-muted text-[14px]'>Search to begin</Text></View>)
                            }}
                        />)}
                </View>
                {modalVisible ? (<ItemInfoModal item={currItem} visible={modalVisible} />) : null}
            </View>
        </KeyboardAvoidingView>
    )
}