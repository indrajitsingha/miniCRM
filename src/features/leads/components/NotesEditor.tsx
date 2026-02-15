import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAddNote } from "../hooks";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, MessageSquarePlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const noteSchema = z.object({
    content: z.string().min(5, "Note must be at least 5 characters").max(500, "Note must be less than 500 characters"),
});

type NoteFormValues = z.infer<typeof noteSchema>;

interface Props {
    leadId: string;
}

export default function NotesEditor({ leadId }: Props) {
    const addNote = useAddNote(leadId);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<NoteFormValues>({
        resolver: zodResolver(noteSchema),
    });

    const onSubmit = (data: NoteFormValues) => {
        addNote.mutate(data.content, {
            onSuccess: () => {
                reset();
            },
        });
    };

    return (
        <Card className="border-2 hover:shadow-lg transition-all duration-300">
            <CardHeader className="border-b ">
                <div className="flex items-center gap-2">
                    <MessageSquarePlus className="h-5 w-5 text-primary" />
                    <CardTitle className="text-xl font-bold">Add Note</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-2">
                        <Textarea
                            placeholder="Type your note here..."
                            {...register("content")}
                            className={`min-h-[120px] ${errors.content ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                        />
                        {errors.content && (
                            <p className="text-sm text-red-500 flex items-center gap-1">
                                <span className="font-medium">⚠</span>
                                {errors.content.message}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            disabled={isSubmitting || addNote.isPending}
                            className="min-w-[120px]"
                        >
                            {addNote.isPending ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <MessageSquarePlus className="mr-2 h-4 w-4" />
                                    Add Note
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
