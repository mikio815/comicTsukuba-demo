"use client";

import { LucideChevronLeft } from "lucide-react";
import { JSX, useState } from "react";
import { BoothData } from "../models/boothData";
import { BoothTagBadge } from "./BoothTagBadge";

export function BoothInfoCard({ data, alwaysExpanded = false }: { data: BoothData, alwaysExpanded?: boolean }): JSX.Element {
    const [isExpanded, setIsExpanded] = alwaysExpanded ? [true, () => { }] : useState(false);

    return (
        <div className="w-full p-4 border-[length:1px] border-[#D1D1D1] flex flex-row gap-4 rounded-lg">
            {/* icon */}
            <div className="w-14 h-14 bg-gray-300 rounded-lg"></div>
            <div className="flex flex-col flex-grow h-60 gap-3 transition-all duration-300" style={isExpanded ? {} : { height: "3.5rem" }}>
                <div className="flex min-h-14 h-14 flex-col justify-between">
                    <div className="flex flex-row gap-1 items-center">
                        <div className="w-6 h-6 flex items-center bg-[#00C1D4] rounded-full justify-center">
                            <span className="text-[0.9375rem] text-white font-bold">
                                {data.space}
                            </span>
                        </div>
                        <span className="font-bold text-lg">
                            {data.name}
                        </span>
                    </div>
                    <div className="flex flex-row gap-2">
                        {
                            data.tags.map((tag) => (
                                <BoothTagBadge key={tag.id} data={tag} />
                            ))
                        }
                    </div>
                </div>
                <div className={`text-sm text-gray-600 overflow-hidden transition-all`}
                    style={{
                        opacity: isExpanded ? 1 : 0,
                    }}>
                    {data.description}
                </div>
            </div>
            {
                !alwaysExpanded && (
                    <button className="w-fit h-14 flex items-center justify-center"
                        type="button"
                        onClick={() => setIsExpanded(!isExpanded)}>

                        <LucideChevronLeft className="text-gray-400 transition-all hover:text-gray-500" style={{
                            transform: isExpanded ? "rotate(-90deg)" : "rotate(0deg)",
                        }} />
                    </button>
                )
            }
        </div>
    );
}