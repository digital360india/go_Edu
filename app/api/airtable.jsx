import Airtable from "airtable";
Airtable.configure({apiKey: process.env.NEXT_PUBLIC_AIRTABLE_TOKEN});
export const base = Airtable.base("appawq76Vx6viR6uW");
export const baseRe = Airtable.base("appTTId2pHBp1Ge3S");
export const enForm = base("counsellorForm");
export const table = base("Sheet2");


