'use client'

import React, { useState } from "react"
import { SideBar } from "./sidebar";
import { BackgroundDecor } from "../../elements/background-decorator";

export const SidebarWrapper = ({ children }: { children: React.ReactNode }) => {

    const [isOpen, setOpen] = useState<boolean>(true);

    return (
        <main className={`h-svh grid grid-rows-[minmax(0,1fr)] relative z-1 ${isOpen ? "grid-cols-[300px_1fr]" : "grid-cols-[50px_1fr]"} transition-all duration-300 overflow-hidden`}>
            <SideBar isOpen={isOpen} toggleOpen={() => setOpen(!isOpen)} />

            <article className="relative min-w-0 overflow-hidden">
                <div className="h-full overflow-y-auto">
                    <div className="flex min-h-full flex-col items-center justify-center p-2">
                        {children}
                    </div>
                </div>

                <BackgroundDecor position="top-6 right-4/6">{"{"}</BackgroundDecor>
                <BackgroundDecor position="top-1/3 left-3/4">{"<"}</BackgroundDecor>
                <BackgroundDecor position="bottom-10 right-24">{">"}</BackgroundDecor>
                <BackgroundDecor position="bottom-12 left-82">{";"}</BackgroundDecor>
                <BackgroundDecor position="top-1/2 left-1/4">{"}"}</BackgroundDecor>
            </article>
        </main>
    )
}