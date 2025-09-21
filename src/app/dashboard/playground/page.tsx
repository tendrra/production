import Chat from "@/components/chat/chat";
import { Suspense } from "react";


export default function PlaygroundPage() {

  return (
    
       <Suspense>
         <main className="flex-1 overflow-y-auto p-4">
          <div className="mx-auto max-w-4xl">
            <Chat />
          </div>
        </main>
       </Suspense>
      

  );
}