import { StickyBanner } from "@/components/ui/sticky-banner";

export function AnnouncementBanner() {
    return (
        <StickyBanner className="bg-gradient-to-b from-blue-500 to-blue-600 relative">
            <p className="mx-0 max-w-[100%] text-white drop-shadow-md">
                We are looking for a new team member to help us with the development of our platform.
            </p>
        </StickyBanner>


    );
}

