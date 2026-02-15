import { useState, useMemo } from "react";
import { useLeadActivities, useDeleteNote, useUpdateNote } from "../hooks";
import type { Activity } from "../types";
import { formatDistanceToNow, format } from "date-fns";
import { MessageSquare, ArrowRightLeft, Phone, Mail, Calendar, Trash2, Pencil, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface Props {
    leadId: string;
}

export default function ActivityTimeline({ leadId }: Props) {
    const {
        data,
        isLoading,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage
    } = useLeadActivities(leadId);

    const deleteNote = useDeleteNote(leadId);
    const updateNote = useUpdateNote(leadId);
    const [noteToDelete, setNoteToDelete] = useState<string | null>(null);
    const [noteToEdit, setNoteToEdit] = useState<{ id: string; content: string } | null>(null);
    const [editContent, setEditContent] = useState("");

    const activities = useMemo(() => data?.pages.flatMap(page => page.data) || [], [data]);


    if (isLoading) {
        return <div className="p-4 text-center">Loading activities...</div>;
    }

    const getIcon = (type: string) => {
        switch (type) {
            case "note":
                return <MessageSquare className="h-4 w-4" />;
            case "status_change":
                return <ArrowRightLeft className="h-4 w-4" />;
            case "email":
                return <Mail className="h-4 w-4" />;
            case "call":
                return <Phone className="h-4 w-4" />;
            default:
                return <Calendar className="h-4 w-4" />;
        }
    };

    const handleDeleteConfirm = () => {
        if (noteToDelete) {
            deleteNote.mutate(noteToDelete, {
                onSuccess: () => {
                    toast.success("Note deleted successfully");
                    setNoteToDelete(null);
                },
                onError: () => {
                    toast.error("Failed to delete note");
                }
            });
        }
    };

    const handleEditConfirm = () => {
        if (noteToEdit && editContent.trim().length >= 5) {
            updateNote.mutate({ noteId: noteToEdit.id, content: editContent }, {
                onSuccess: () => {
                    toast.success("Note updated successfully");
                    setNoteToEdit(null);
                },
                onError: () => {
                    toast.error("Failed to update note");
                }
            });
        }
    };

    return (
        <>
            <Card className="border-2 hover:shadow-lg transition-all duration-300">
                <CardHeader className="border-b ">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-2xl font-bold">Activity Timeline</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{activities?.length || 0} activities</span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6">
                    <div className="space-y-6">
                        {activities?.map((activity: Activity) => (
                            <div key={activity.id} className="flex group hover:bg-muted/30 -mx-4 px-4 py-2 rounded-lg transition-colors">
                                <div className="mr-4 flex flex-col items-center">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 bg-background shadow-sm group-hover:shadow-md transition-shadow">
                                        {getIcon(activity.type)}
                                    </div>
                                    <div className="h-full w-0.5 bg-border my-2" />
                                </div>
                                <div className="space-y-1 pb-6 flex-1">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <p className="text-sm font-medium leading-none">
                                                {activity.author} <span className="text-muted-foreground font-normal">
                                                    {activity.type === "note" ? "added a note" :
                                                        activity.type === "status_change" ? "changed status" :
                                                            `logged ${activity.type}`}
                                                </span>
                                            </p>
                                        </div>
                                        {activity.type === "note" && (
                                            <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    onClick={() => {
                                                        setNoteToEdit({ id: activity.id, content: activity.content });
                                                        setEditContent(activity.content);
                                                    }}
                                                >
                                                    <Pencil className="h-4 w-4 text-muted-foreground" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    onClick={() => setNoteToDelete(activity.id)}
                                                >
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-sm text-muted-foreground pt-1 whitespace-pre-wrap">
                                        {activity.content}
                                    </p>
                                    <p className="text-xs text-muted-foreground pt-1" title={format(new Date(activity.createdAt), "PPpp")}>
                                        {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {!activities?.length && (
                            <div className="text-center text-muted-foreground py-8">No activities yet.</div>
                        )}

                        {hasNextPage && (
                            <div className="flex justify-center pt-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => fetchNextPage()}
                                    disabled={isFetchingNextPage}
                                    className="w-full max-w-[200px]"
                                >
                                    {isFetchingNextPage ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : null}
                                    {isFetchingNextPage ? "Loading..." : "Load More Activities"}
                                </Button>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            
            <Dialog open={!!noteToDelete} onOpenChange={(open) => !open && setNoteToDelete(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Note</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete this note? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setNoteToDelete(null)}>Cancel</Button>
                        <Button
                            variant="destructive"
                            onClick={handleDeleteConfirm}
                            disabled={deleteNote.isPending}
                        >
                            {deleteNote.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            
            <Dialog open={!!noteToEdit} onOpenChange={(open) => !open && setNoteToEdit(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Note</DialogTitle>
                        <DialogDescription>
                            Modify your note content below.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <Textarea
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            placeholder="Note content..."
                            className="min-h-[100px]"
                        />
                        {editContent.trim().length < 5 && (
                            <p className="text-xs text-red-500 mt-2">Note must be at least 5 characters.</p>
                        )}
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setNoteToEdit(null)}>Cancel</Button>
                        <Button
                            onClick={handleEditConfirm}
                            disabled={updateNote.isPending || editContent.trim().length < 5}
                        >
                            {updateNote.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
