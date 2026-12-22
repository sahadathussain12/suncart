'use client'

import { UpdateProfileModalPage } from "@/components/UpdateProfileModal";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

const ProfilePage = () => {
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  const user = data?.user;

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/signin");
    }
  }, [isPending, user, router]);

  if (isPending || !user) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-5 sm:p-10 flex border w-full max-w-5xl mx-auto flex-col items-center justify-center mt-5 space-y-5 shadow">
      <Image
        src={user?.image || "/suncart.png"}
        alt="User"
        width={300}
        height={200}
        className="rounded-full w-40 h-40 sm:w-auto sm:h-auto object-cover"
      />
      <h2>{user?.name}</h2>
      <p className="break-all text-center">{user?.email}</p>
      <UpdateProfileModalPage />
    </div>
  );
};

export default ProfilePage;
