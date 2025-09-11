import { BoothInfoCard } from "./_components/BoothInfoCard";
import { BoothData } from "./models/boothData";

export default function Page() {
    const dummyDataList: BoothData[] = [
        {
            id: "1",
            space: 12,
            name: "サークルA",
            description: "これはサークルAの説明です。",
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
                }
            ]
        }
    ]

    return (
        <div className="w-[1024px] max-w-full flex flex-col gap-6 px-4 py-6 mx-auto">
            <h1 className="text-2xl font-bold">
                {
                    "出展一覧"
                }
            </h1>
            <div className="gap-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {
                        dummyDataList.map((data) => (
                            <>
                                <div className="col-span-1 md:hidden" key={data.id} >
                                    <BoothInfoCard data={data} alwaysExpanded={false} />
                                </div>
                                <div className="col-span-1 hidden md:block" key={data.id + "_alwaysExpanded"} >
                                    <BoothInfoCard data={data} alwaysExpanded={true} />
                                </div>
                            </>
                        ))
                    }
                </div>
            </div>
        </div>
    );
}
