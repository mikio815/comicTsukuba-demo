"use client";

import { LucidePlus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BoothInfoCard } from "./_components/BoothInfoCard";
import { BoothTagBadge } from "./_components/BoothTagBadge";
import { BoothData } from "./models/boothData";
import { BoothTagData } from "./models/boothTagData";

export default function Page() {
    const [showFilterMenu, setShowFilterMenu] = useState(false);
    const [filterTags, setFilterTags] = useState<BoothTagData[]>([]);
    const [filterInput, setFilterInput] = useState("");

    const dummyDataList: BoothData[] = [
        {
            id: "1",
            space: 12,
            name: "サークルA",
            description: "これはサークルAの説明です。¥nこれはサークルAの説明です。これはサークルAの説明です。これはサークルAの説明です。これはサークルAの説明です。これはサークルAの説明です。これはサークルAの説明です。これはサークルAの説明です。これはサークルAの説明です。これはサークルAの説明です。これはサークルAの説明です。これはサークルAの説明です。これはサークルAの説明です。v",
            tags: [
                {
                    id: "1",
                    name: "出展",
                    bgColor: "#cffafe",
                    fgColor: "#155e75",
                },
                {
                    id: "3",
                    name: "小説",
                    bgColor: "#fef3c7",
                    fgColor: "#854d0e",
                },
                {
                    id: "5",
                    name: "1日目",
                    bgColor: "#ede9fe",
                    fgColor: "#5b21b6",
                },
                {
                    id: "6",
                    name: "2日目",
                    bgColor: "#ede9fe",
                    fgColor: "#5b21b6",
                }
            ]
        },
        {
            id: "2",
            space: 7,
            name: "サークルB",
            description: "これはサークルBの説明です。",
            tags: [
                {
                    id: "2",
                    name: "委託",
                    bgColor: "#cffafe",
                    fgColor: "#155e75",
                },
                {
                    id: "4",
                    name: "イラスト",
                    bgColor: "#ffe4e6",
                    fgColor: "#9f1239",
                },
                {
                    id: "6",
                    name: "2日目",
                    bgColor: "#ede9fe",
                    fgColor: "#5b21b6",
                }
            ]
        }
    ]

    const filteredDataList = dummyDataList.filter((data) => {
        return filterTags.every((tag) => data.tags.some((t) => t.id === tag.id))
    }).filter((data) => {
        if (filterInput.trim() === "") {
            return true;
        }
        const lowerInput = filterInput.toLowerCase();
        return data.name.toLowerCase().includes(lowerInput) || data.description.toLowerCase().includes(lowerInput);
    });

    return (
        <div className="w-[1024px] max-w-full flex flex-col gap-6 px-4 py-6 mx-auto">
            <h1 className="text-2xl font-bold">
                {
                    "出展一覧"
                }
            </h1>
            <div className="flex flex-col gap-6">
                <div className="w-full h-fit flex flex-col gap-2">
                    <input className="w-full h-12 px-6 bg-gray-100 rounded-xl placeholder-gray-500"
                        type="text"
                        placeholder="サークル名・キーワードで検索..."
                        value={filterInput}
                        onChange={(e) => setFilterInput(e.target.value)}
                    />
                    <div className="w-fit h-fit flex flex-row gap-3 items-center relative">
                        <button className="w-fit h-fit px-2 py-1.5 border border-gray-400 rounded-full text-gray-500 flex flex-row items-center"
                            onClick={() => {
                                setShowFilterMenu(!showFilterMenu);
                            }}>

                            <LucidePlus className="text-gray-400" size={20} />
                            {
                                "絞り込みを追加"
                            }
                        </button>
                        {
                            filterTags.map((tag) => (
                                <button key={tag.id} onClick={() => setFilterTags(filterTags.filter((t) => t.id !== tag.id))}>
                                    <BoothTagBadge key={tag.id} data={tag} />
                                </button>
                            ))
                        }
                        {
                            <AnimatePresence>
                                {
                                    showFilterMenu && <motion.div className="w-72 h-fit bg-white rounded-lg shadow-md p-4 absolute inset-[unset] left-0 top-full flex flex-row gap-2 flex-wrap content-start"
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0, transition: { duration: 0.15 } }}
                                        exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
                                        key="filter-menu">

                                        {
                                            dummyDataList.flatMap((data) => data.tags)
                                                .sort((a, b) => a.id.localeCompare(b.id))
                                                .filter((tag) => !filterTags.some((t) => t.id === tag.id))
                                                .map((tag) => (
                                                    <button onClick={() => setFilterTags([...filterTags, tag])} key={tag.id}>
                                                        <BoothTagBadge data={tag} />
                                                    </button>
                                                ))
                                        }
                                    </motion.div>
                                }
                            </AnimatePresence>
                        }
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {
                        filteredDataList.map((data) => (
                            <div className="col-span-1 md:hidden" key={data.id} >
                                <BoothInfoCard data={data} alwaysExpanded={false} />
                            </div>
                        ))
                    }
                    {

                        filteredDataList.map((data) => (
                            <div className="col-span-1 hidden md:block" key={data.id} >
                                <BoothInfoCard data={data} alwaysExpanded={true} />
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
}
