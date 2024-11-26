// import { PlusIcon } from "@heroicons/react/outline";
// import { useTranslation } from "next-i18next";
// import React from "react";
// import {
//   IndividualPost,
//   PostTypes,
// } from "../../../../../store/Posts/postByIdSlice";
// import NewAddressField from "./NewAddressField";

// interface Props {
//   postData: IndividualPost;
//   disabled: boolean;
//   address: string[];
// }

// const AddressInputForm = ({ postData, disabled, address }: Props) => {
//   // const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
//   const { t } = useTranslation("modals");
//   // const [numFields, setNumFields] = useState(() => {
//   //   return Math.max(1, selectedEvent.address.length);
//   // });

//   // useEffect(() => {
//   //   if (selectedEvent.address.length === 0) {
//   //     setNumFields(1);
//   //   }
//   // }, [selectedEvent.address.length]);
//   const numFields = address.length + 1;
//   return (
//     <div className="flex flex-col items-start w-full h-auto">
//       <div className="my-3 text-sm flex flex-col w-full">
//         <div className=" text-left shrink-0">
//           {postData.postType === PostTypes.TRANSPORT
//             ? t("add-transport-waypoints")
//             : t("your-address")}
//           :
//         </div>
//         <div className="my-3">
//           {Array.from(Array(numFields)).map((address, index) => (
//             <NewAddressField
//               // setNumFields={setNumFields}
//               key={`address-field-${index}`}
//               added={false}
//               // added={index < selectedEvent.address.length}
//               index={index}
//             />
//           ))}
//         </div>
//         {postData.postType === PostTypes.TRANSPORT &&
//           numFields === address.length && (
//             <button
//               type="button"
//               disabled={disabled}
//               onClick={() => {
//                 // setNumFields(numFields + 1);
//               }}
//               className="ml-auto w-auto h-auto flex items-center text-blue-500 hover:text-white px-4 py-2 text-sm transition-colors border border-blue-500 hover:bg-blue-500 p-2  rounded-full"
//             >
//               <PlusIcon className="h-5 w-5 mr-3" />
//               {t("add-waypoint")}
//             </button>
//           )}
//       </div>
//     </div>
//   );
// };

// export default AddressInputForm;
export {};
