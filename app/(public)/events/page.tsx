import { fetchEvents } from "@/services/event";
import { Event } from "@/types/Event";
import Image from "next/image";
import Link from "next/link";
import { BiCartAdd } from "react-icons/bi";
import { BsEye } from "react-icons/bs";

const EventsPage = async () => {
    const events: Event[] = await fetchEvents()
    console.log("Events => ", events)
    return (
        <div className="w-full pb-24">
            <h1 className="text-white">Events</h1>
            <div className="h-full  mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                {
                    events.map((event, index) => (
                        <div key={index} className="">
                            <div
                                key={index}
                                className="group relative space-y-4 backdrop-blur-lg dark:bg-[#0f0f0f5b] bg-white/40 shadow-2 rounded-2xl p-2 py-4 mt-4"
                            >
                                <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-2xl h-80">
                                    <Image
                                        width={500}
                                        height={500}
                                        src={`/uploads/events/${event.thumbnail}`}
                                        alt={event.name}
                                        className="h-full w-full object-cover lg:h-full lg:w-full"
                                    />
                                </div>
                                <div className="mt-4 text-sm px-4 flex justify-between items-center">
                                    <h3 className="text-sm dark:text-white text-black">
                                        {event.name}
                                    </h3>

                                    <p className="font-small text-red-500">Mk15,000</p>

                                    <div className="flex space-x-4 items-center justify-center">
                                        <Link href={`/events/${event._id}`}><BsEye size={20} className="fill-[red] dark:fill-[#f11f1f]" /></Link>

                                        <p className="text-sm font-medium rounded-full">
                                            <BiCartAdd size={20} className="fill-[red] dark:fill-[#f11f1f]" />
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );

}

export default EventsPage;
