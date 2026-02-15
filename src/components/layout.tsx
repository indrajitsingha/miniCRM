import { Outlet } from "react-router-dom";
import { ModeToggle } from "./mode-toggle";

export default function Layout() {
    return (
        <div className="min-h-screen bg-background font-sans antialiased">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 items-center justify-between px-6 mx-auto">
                    <div className="mr-4 flex">
                        <a className="mr-6 flex items-center space-x-2 font-bold" href="/">
                            Mini CRM
                        </a>
                    </div>
                    <div className="flex items-center space-x-2">
                        <ModeToggle />
                    </div>
                </div>
            </header>
            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    );
}
