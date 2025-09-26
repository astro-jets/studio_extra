import EventActionsCard from "@/components/Cards/eventActionsCard";
import NewEventForm from "@/components/Forms/newEvent";
import MobileSearchBar from "@/components/search/MobileSearchBar";
import { fetchEvents } from "@/services/event";
import { Event } from "@/types/Event";
import Link from "next/link";
import { BsEye, BsPencil, BsSearch, BsTrash } from "react-icons/bs";

const EventNew = async () => {
    const events: Event[] = await fetchEvents();
    return (
        <div className="flex flex-col w-full space-y-6">
            <div className="w-1/2 flex">
                <NewEventForm />
                <div className="relative w-[70%] flex space-x-3 h-10 items-center">

                    <input
                        type="text"
                        placeholder="search"
                        className="w-full font-thin bg-transparent outline-none text-white px-3 py-3 border-b border-b-white border-0 placeholder:text-gray-700"
                    />
                    <div className="cursor-pointer absolute top-0 right-10 rounded-full p-2 backdrop-blur-2xl bg-[#ff0000de] flex items-center justify-center overflow-hidden">
                        <BsSearch className="relative fill-black dark:fill-white " size={20} color="white" />
                    </div>
                </div>
            </div>
            {events && events.length &&
                <div className="grid grid-cols-4 gap-4  p-2">
                    {events.map((event, index) => (
                        <div className="flex flex-col">
                            <div key={event._id} className="items-start justify-start h-full w-50 p-2 space-y-2 backdrop-blur-2xl bg-[#111111c5] flex flex-col relative cursor-pointer rounded-t-2xl ">
                                <img
                                    src={`/uploads/events/${event.thumbnail}`}
                                    key={event.thumbnail}
                                    className=" w-full h-50 object-cover rounded-2xl"
                                    alt=""
                                />
                                <p className="text-white text-xl font-thin text-center w-full">{event.name}</p>
                            </div>
                            <EventActionsCard event={event} />
                        </div>
                    ))}
                </div>}
        </div>
    );
}

export default EventNew;