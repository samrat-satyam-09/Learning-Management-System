"use client";
import React, { FC, useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Logo from "../../public/assets/GrowthUpSkills.svg";

type Props = {
  videoUrl: string;
  title: string;
};

const CoursePlayer: FC<Props> = ({ videoUrl, title }) => {
  const [videoData, setVideoData] = useState({ otp: "", playbackInfo: "" });
  const [loading, setLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .post("http://localhost:8000/api/v1/getVdoCipherOTP", { videoId: videoUrl })
      .then((res) => {
        setVideoData(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [videoUrl]);

  return (
    <div
      className="relative w-full group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ background: "#000" }}
    >
      {/* Aspect ratio container — 16:9 */}
      <div style={{ paddingTop: "56.25%", position: "relative" }}>

        {/* ── Loading skeleton ── */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0d0d0d]">
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                border: "3px solid transparent",
                borderTopColor: "#ff2f36",
                borderRightColor: "#ff2f36",
                animation: "arcSpin 0.9s linear infinite",
              }}
            />
            <style>{`@keyframes arcSpin { to { transform: rotate(360deg) } }`}</style>
          </div>
        )}

        {/* ── VdoCipher iframe ── */}
        {videoData.otp && videoData.playbackInfo && (
          <iframe
            src={`https://player.vdocipher.com/v2/?otp=${videoData.otp}&playbackInfo=${videoData.playbackInfo}&player=1KcTpIMHDbt334Xa`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              border: "none",
              display: "block",
            }}
            allow="encrypted-media"
            allowFullScreen
          />
        )}

        {/* ── Top gradient bar (Netflix-style) ── */}
        <div
          className="absolute top-0 left-0 right-0 h-16 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, transparent 100%)",
            opacity: isHovered || loading ? 1 : 0,
            transition: "opacity 0.3s ease",
            zIndex: 10,
          }}
        />

        {/* ── Bottom gradient (Prime-style) ── */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)",
            opacity: isHovered || loading ? 1 : 0,
            transition: "opacity 0.3s ease",
            zIndex: 10,
          }}
        />

        {/* ── Branding watermark (top-right) ── */}
        {videoData.otp && (
          <div
            className="absolute top-3 right-3 pointer-events-none"
            style={{
              opacity: isHovered ? 0.9 : 0.75,
              transition: "opacity 0.3s ease",
              zIndex: 20,
            }}
          >
            <Image
              priority
              src={Logo}
              alt="GrowthUpSkills"
              className="w-[7rem] 800px:w-[8.5rem] object-contain drop-shadow-lg"
            />
          </div>
        )}

        {/* ── Title badge (bottom-left) — shown on hover ── */}
        {title && videoData.otp && (
          <div
            className="absolute bottom-3 left-4 pointer-events-none"
            style={{
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? "translateY(0)" : "translateY(6px)",
              transition: "all 0.3s ease",
              zIndex: 20,
            }}
          >
            <span
              className="text-white text-[11px] 800px:text-[13px] font-medium tracking-wide"
              style={{
                textShadow: "0 1px 8px rgba(0,0,0,0.9)",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              {title}
            </span>
          </div>
        )}
      </div>

      {/* ── Cinematic border glow (red = Netflix accent) ── */}
      <div
        className="absolute inset-0 pointer-events-none rounded-sm"
        style={{
          boxShadow: isHovered
            ? "0 0 0 2px #080C16, 0 8px 32px rgba(8,12,22,0.85)"
            : "0 0 0 1.5px #080C16, 0 4px 20px rgba(8,12,22,0.6)",
          transition: "box-shadow 0.35s ease",
          zIndex: 30,
        }}
      />
    </div>
  );
};

export default CoursePlayer;
