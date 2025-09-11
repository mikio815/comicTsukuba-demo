import { JSX } from "react";
import { BoothTagData } from "../models/boothTagData";

export function BoothTagBadge({ data }: { data: BoothTagData }): JSX.Element {
    return (
        <div className="w-fit h-6 px-2 py-1 flex place-items-center justify-center rounded"
            style={{
                backgroundColor: data.bgColor,
                color: data.fgColor
            }}>
            <span className="text-sm">{data.name}</span>
        </div>
    );
}