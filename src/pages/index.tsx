import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import {VideoCard} from "../Components/VideoCard";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
   <div>
  
    <VideoCard title={"how to learn next Js "} author={"Pratap Singh"}  views={"2.3M views"} timestamp={"3 days ago"}>

    </VideoCard>
   </div>
  );
}
