import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AppLogo } from "./icons";
import { Card, CardContent } from "./ui/card";

export function AvatarPanel() {
  const avatarImage = PlaceHolderImages.find(img => img.id === 'avatar-placeholder');

  return (
    <aside className="w-1/3 flex-col border-r bg-secondary/20 p-6 hidden md:flex">
      <div className="flex items-center gap-2 mb-6">
        <AppLogo className="w-8 h-8 text-primary" />
        <h1 className="text-2xl font-bold font-headline text-primary">Sinhala AI Mitraya</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-6">
        ඔබේ මිත්‍රශීලී AI සහායක. ඕනෑම දෙයක් සිංහලෙන් අසන්න!
        (Your friendly AI assistant. Ask anything in Sinhala!)
      </p>
      <Card className="flex-grow flex flex-col items-center justify-center bg-background/50 overflow-hidden shadow-inner">
        <CardContent className="p-4 flex items-center justify-center">
          {avatarImage && (
            <Image 
              src={avatarImage.imageUrl}
              alt={avatarImage.description}
              width={512}
              height={512}
              className="rounded-full object-cover w-64 h-64"
              priority
              data-ai-hint={avatarImage.imageHint}
            />
          )}
        </CardContent>
      </Card>
      <footer className="text-center text-xs text-muted-foreground mt-6">
        Created with Gemini and Firebase
      </footer>
    </aside>
  );
}
