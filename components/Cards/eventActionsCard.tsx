"use client"

import { BsEye, BsPencil, BsTrash } from "react-icons/bs";
import EventCard1 from "./eventCard1";
import { Event } from "@/types/Event";
import { useState } from "react";
import DeleteModal from "../Modals/DeleteModal";
import ErrorModal from "../Modals/ErrorModal";
import { deleteEvent } from "@/services/event";
import SuccessModal from "../Modals/SuccessModal";
import { useRouter } from "next/navigation";

const EventActionsCard = ({ event }: { event: Event }) => {
    const [showEventCard, setShowEventCard] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const router = useRouter()

    const deleteCurrentEvent = async (id: string) => {
        const res = await deleteEvent(id);
        if (!res.status) {
            setShowErrorModal(true)
        }
        setShowDeleteModal(false)
        setShowSuccessModal(true)
    }
    return (
        <div className="">
            <div className="w-50 flex items-center justify-around backdrop-blur-2xl bg-[#111111c5] rounded-b-2xl pb-2">
                <BsEye size={25} className="fill-[red] dark:fill-[#f11f1f]"
                    onClick={() => { setShowEventCard(true) }}
                />
                <BsPencil size={20} className="fill-[red] dark:fill-[#f11f1f]" />
                <BsTrash size={20} className="fill-[red] dark:fill-[#f11f1f]"
                    onClick={() => { setShowDeleteModal(true) }}
                />
            </div>
            <EventCard1 event={event} isOpen={showEventCard} onClose={() => { setShowEventCard(false) }} />

            <SuccessModal
                isOpen={showSuccessModal}
                message={`Successfully delete the event ${event.name}`}
                title={`Delete Success`}
                onClose={() => { setShowSuccessModal(false); router.refresh() }}
                url=""
            />
            {showDeleteModal &&
                <DeleteModal
                    isOpen={showDeleteModal}
                    message={`Are you sure you want to delete the event ${event.name}`}
                    title={`Delete ${event.name} event`}
                    onClose={() => { setShowDeleteModal(false); }}
                    onDelete={() => { deleteCurrentEvent(event._id!) }}
                    url={""}
                />
            }
            <ErrorModal
                isOpen={showErrorModal}
                message={`Failed to delete the event ${event.name}`}
                title={`Failed to delete`}
                onClose={() => { setShowErrorModal(false); }}
                url=""
            />
        </div>
    );
}

export default EventActionsCard;