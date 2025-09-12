import { Url } from "url";
import { BoothTagData } from "./boothTagData";

export type BoothData = {
    id: string;
    space?: number;
    name: string;
    description: string;
    tags: BoothTagData[];
    links: {
        x_id?: string;
        instagram_id?: string;
        website?: Url;
    }
};
