import React, { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

interface VideoSectionProps {
  videoSrc?: string;
  thumbnailSrc?: string;
  title?: string;
  description?: string;
}

const VideoSection = ({
  videoSrc = "https://drive.google.com/file/d/1whOzRaCh2PD0hcTKXvSJ1CMuizJpl3fy/preview",
  thumbnailSrc = "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80",
  title = "Africa's Energy Sovereignty Starts Here",
  description = "TEIC bridges policy and pipeline, connecting today's infrastructure challenges with tomorrow's energy independence. Watch how we're mobilizing financing, elevating African capacity, and transforming the continent's energy future through strategic partnerships with industry leaders.",
}: VideoSectionProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVideoLoad = () => {
    setIsVideoLoaded(true);
  };

  return (
    <div className="w-full py-20 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-strong leading-tight">
              {title}
            </h2>
            <p className="text-lg text-text-muted leading-relaxed">
              {description}
            </p>
            <Button variant="secondary" size="lg" className="mt-4">
              Subscribe for Access
            </Button>
          </div>

          <div className="order-1 lg:order-2 relative group">
            <Card className="overflow-hidden bg-black rounded-3xl shadow-soft hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-0 relative">
                <iframe
                  src={videoSrc}
                  className="w-full aspect-video"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title="TEIC Platform Introduction"
                ></iframe>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
