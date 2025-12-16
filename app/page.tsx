"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { IVideo } from "../models/Video";
import { apiClient } from "../lib/api-clients"; // 👈 Back to using this
import VideoFeed from "./components/VideoFeed";

export default function Home() {
  const [videos, setVideos] = useState<IVideo[]>([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const data = await apiClient.getVideos();
        setVideos(data);
      } catch (error) {
        console.error("Error fetching videos:", error);
      }
    };
    fetchVideos();
  }, []);

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">ImageKit ReelsPro</h1>
        <Link href="/upload" className="btn btn-primary text-white">
           Upload Video
        </Link>
      </div>

      <VideoFeed videos={videos} />
    </main>
  );
}