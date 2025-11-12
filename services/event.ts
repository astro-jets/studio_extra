"use server";
import { axiosInstance } from "@/services/instance";

export const fetchEvents = async () => {
  try {
    const res = await axiosInstance.get("/event/all");
    return res.data.events;
  } catch (e) {
    console.log(e);
  }
};

export const fetchSingleEvent = async (id: string) => {
  try {
    const res = await axiosInstance.get(`/event/one/?id=${id}`);
    console.log("BE AXIOS RES => ", res);
    return res;
  } catch (e) {
    console.log(e);
  }
};

export const createEvent = async (event: FormData) => {
  const response = await axiosInstance.post("/event/new/", event);
  return response;
};

export const fetchEventById = async (id: string) => {
  try {
    const res = await axiosInstance.get(`/event/one/?id=${id}`);
    return res.data.event;
  } catch (e) {
    console.log(e);
  }
};

export const deleteEvent = async (id: string) => {
  const response = await axiosInstance.delete(`/event/delete/?id=${id}`);
  return response.data;
};
