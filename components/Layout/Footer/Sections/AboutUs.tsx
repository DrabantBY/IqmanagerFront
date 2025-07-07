// import Collapsible from '../Components/Collapsible';
// import Column from '../Components/Column';
// interface Link {
//   title: string;
//   path: string;
// }
// interface Props {
//   title: string;
//   aboutUs: string;
//   partners: string;
//   clients: string;
//   contacts: string;
//   bankDetails: string;
//   privacyPolicy: string;
//   posters: string;
//   ourEvents: string;
// }

// const AboutUs = (props: Props) => {
//   const links: Link[] = [
//     // { path: '/project-history', title: props.aboutUs },
//     { path: '/clients', title: props.clients },
//     { path: '/contacts', title: props.contacts },
//     { path: '/requisites', title: props.bankDetails },
//     { path: '/posters', title: props.posters },
//     { path: '/our-events', title: props.ourEvents },
//     // { path: '/partners', title: props.partners },
//     // { path: '/privacy-policy', title: props.privacyPolicy },
//   ];

//   return (
//     <>
//       <div className="sm:block sm:row-start-2 md:hidden">
//         <Collapsible title={props.title} links={links} />
//       </div>
//       <div className="hidden md:block">
//         <Column title={props.title} links={links} />
//       </div>
//     </>
//   );
// };

// export default AboutUs;
