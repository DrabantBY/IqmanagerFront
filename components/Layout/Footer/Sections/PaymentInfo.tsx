// import Image from 'next/image';
// interface Props {
//   title: string;
// }
// const PaymentInfo = (props: Props) => {
//   const links = [
//     { title: 'visa', img: '/footer/visa.webp' },
//     { title: 'mastercard', img: '/footer/mastercard.webp' },
//     { title: 'mir', img: '/footer/mir.webp' },
//   ];
//   return (
//     <div className="flex flex-col p-4 lg:p-0  md:max-w-fit justify-between md:justify-start  md:border-none">
//       <span className="text-lg pb-4 font-normal md:font-medium">
//         {props.title}
//       </span>
//       <nav className="flex lg:justify-end">
//         {links.map((l) => (
//           <span
//             key={`payment-method-${l.title}`}
//             className="h-[30px] w-[48px] relative mx-3 md:mx-1 first:ml-0 last:mr-0 "
//           >
//             <Image layout="fill" src={l.img} alt={`${l.title} icon`} />
//           </span>
//         ))}
//       </nav>
//     </div>
//   );
// };

// export default PaymentInfo;
