export type BoothModel = {
	id: string;
	name: string;
	participant: {
		day1: ParticipantForm;
		day2: ParticipantForm;
	}
	categoryIdList: string[];
	profile: {
		iconUrl?: string;
		description?: string;
	}
}

export type ParticipantForm = {
	type: "booth",
	spaceNum: number;
} | {
	type: "consignment",
} | {
	type: "none",
}
