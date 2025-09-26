"use client"

import { BsEye, BsPencil, BsTrash } from "react-icons/bs";
// import trackCard1 from "./trackCard1";
import { useState } from "react";
import DeleteModal from "../Modals/DeleteModal";
import ErrorModal from "../Modals/ErrorModal";
// import { deletetrack } from "@/services/track";
import SuccessModal from "../Modals/SuccessModal";
import { useRouter } from "next/navigation";
import { Track } from "@/types/Track";

const TrackActionsCard = ({ track }: { track: Track }) => {
    const [showtrackCard, setShowtrackCard] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const router = useRouter()

    const deleteCurrenttrack = async (id: string) => {
        // const res = await deletetrack(id);
        // if (!res.status) {
        //     setShowErrorModal(true)
        // }
        setShowDeleteModal(false)
        setShowSuccessModal(true)
    }
    return (
        <div className="">
            <div className="w-50 flex items-center justify-around backdrop-blur-2xl bg-[#111111c5] rounded-b-2xl pb-2">
                <BsEye size={25} className="fill-[red] dark:fill-[#f11f1f]"
                    onClick={() => { setShowtrackCard(true) }}
                />
                <BsPencil size={20} className="fill-[red] dark:fill-[#f11f1f]" />
                <BsTrash size={20} className="fill-[red] dark:fill-[#f11f1f]"
                    onClick={() => { setShowDeleteModal(true) }}
                />
            </div>
            {/* <trackCard1 track={track} isOpen={showtrackCard} onClose={() => { setShowtrackCard(false) }} /> */}

            <SuccessModal
                isOpen={showSuccessModal}
                message={`Successfully delete the track ${track.title}`}
                title={`Delete Success`}
                onClose={() => { setShowSuccessModal(false); router.refresh() }}
                url=""
            />
            {showDeleteModal &&
                <DeleteModal
                    isOpen={showDeleteModal}
                    message={`Are you sure you want to delete the track ${track.title}`}
                    title={`Delete ${track.title} track`}
                    onClose={() => { setShowDeleteModal(false); }}
                    onDelete={() => { deleteCurrenttrack(track._id!) }}
                    url={""}
                />
            }
            <ErrorModal
                isOpen={showErrorModal}
                message={`Failed to delete the track ${track.title}`}
                title={`Failed to delete`}
                onClose={() => { setShowErrorModal(false); }}
                url=""
            />
        </div>
    );
}

export default TrackActionsCard;