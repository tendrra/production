'use client'

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { KnowledgeDataTable } from "@/components/Dashboard/knowledge-data-table"

export default function KnowledgePage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Knowledge</h1>
          <p className="text-muted-foreground">
            Manage your knowledge base and upload files.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Upload Files</Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Manage Knowledge Files</DialogTitle>
              <DialogDescription>
                Upload new files to your knowledge base and manage existing ones.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="picture">Upload a File (PDF, DOCX, etc.)</Label>
                <Input id="picture" type="file" />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold mb-2">Uploaded Files</h3>
                <KnowledgeDataTable />
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      {/* You can add more UI elements here to display knowledge base content */}
      <div className="border rounded-lg p-8 text-center">
        <h2 className="text-2xl font-semibold">Your Knowledge Base is Empty</h2>
        <p className="mt-2 text-muted-foreground">Start by uploading some files to build your knowledge base.</p>
      </div>
    </div>
  )
}