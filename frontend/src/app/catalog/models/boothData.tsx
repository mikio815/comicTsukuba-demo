import { BoothTagData } from "./boothTagData";

export type BoothData = {
    id: string;
    space?: number;
    name: string;
    description: string;
    tags: BoothTagData[];
};
