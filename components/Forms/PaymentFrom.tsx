'use client'

import { useState } from "react";
import { BiEnvelope, BiPhone, BiCreditCardFront } from "react-icons/bi";
import { FaTicketAlt } from "react-icons/fa";
import { LiaTicketAltSolid } from "react-icons/lia";


const PayementForm = () => {
    const [showForm, setshowForm] = useState(false);
    return (
        <>
            {showForm ?
                <div className=" w-full md:w-1/2 rounded-2xl flex flex-col items-center">
                    <form className="w-full flex flex-col items-center space-y-4 py-4" method='post' action='#'>
                        <div className="p-2 w-full space-y-4  text-white flex flex-col items-center">
                            <div className="line  w-full"></div>
                            <h5 className="text-xl text-white font-extralight">Select ticket</h5>
                            <div className="line my-3 w-full"></div>
                            <div className="w-full grid grid-cols-2 gap-4">
                                <div className=" border border-dashed border-white p-2 rounded-2xl flex flex-col md:flex-row justify-center items-center w-full text-center">
                                    <LiaTicketAltSolid color='white' size={25} />
                                    <p>Early Bird</p>
                                    <p>MK 25,000</p>

                                </div>

                                <div className="border border-dashed border-[goldenrod] p-2 rounded-2xl  flex  flex-col md:flex-row  justify-center items-center  text-center">
                                    <FaTicketAlt color='gold' size={25} />
                                    <p>VIP</p>
                                    <p>MK 40,000</p>
                                </div>
                            </div>
                            <div className="line my-3 w-full"></div>
                            <h3 className="text-center text-white">PAYMENT DETAILS</h3>
                            <div className="line my-3 w-full"></div>
                            <div className="relative flex flex-col items-start w-full">
                                <label className="text-lg font-extralight">Email</label>
                                <BiEnvelope size={20} className="fill-[gray] absolute bottom-2 left-2" />
                                <input
                                    type="email"
                                    className="w-full bg-[#ffffff0c] text-white font-thin outline-none h-10 border rounded-lg p-2 border-red-500 pl-8"
                                    placeholder="(e.g yourname@gmail.com) "
                                />
                            </div>
                            <div className="relative flex flex-col items-start w-full">
                                <label className="text-lg font-extralight">Phone Number</label>
                                <BiPhone size={20} className="fill-[gray] absolute bottom-2 left-2" />
                                <input
                                    type="text"
                                    className="w-full bg-[#ffffff0c] text-white font-thin outline-none h-10 border p-2 pl-8 rounded-lg border-red-500"
                                    placeholder="enter your phone  "
                                />
                            </div>
                            <div className="w-full flex justify-between">
                                <div className="relative flex flex-col items-start w-[65%]">
                                    <label className="text-lg font-extralight">Card Number</label>
                                    <BiCreditCardFront size={20} className="fill-[gray] absolute bottom-2 left-2" />
                                    <input
                                        type="password"
                                        className="w-full !bg-[#ffffff0c] text-white font-thin outline-none h-10 border p-2 pl-8 rounded-lg border-red-500"
                                    />
                                </div>

                                <div className="flex flex-col items-start w-[30%]">
                                    <label className="text-lg font-extralight">CVV</label>
                                    <input
                                        type="text"
                                        className="w-full bg-[#ffffff0c] text-white font-thin outline-none h-10 border p-2 rounded-lg border-red-500"
                                        placeholder="CVV "
                                    // maxlength="3"
                                    />
                                </div>
                            </div>
                        </div>
                        <button className="w-11/12 text-white text-sm rounded-xl p-2 bg-red-400 border-4 border-red-600">
                            Buy Ticket
                        </button>
                    </form>
                </div>
                :
                <button
                    className="w-11/12 text-white text-sm rounded-xl p-2 bg-red-400 border-4 border-red-600"
                    onClick={() => {
                        setshowForm(!showForm)
                    }}
                >
                    Buy Ticket
                </button>
            }
        </>
    );
}

export default PayementForm;