"use client"

import Link from "next/link";
import { useEffect, useState } from "react";

import UseWorkSpaceId from "@/features/workspace/hooks/use-workspace-id";
import WorkSpaceMemberAvatar from "./WorkSpaceMemberAvatar";
import { UseConfirm } from "@/hooks/use-confirm";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/toast";
import { Loader, MoreVerticalIcon } from "lucide-react";

import axios from "axios";

interface WorkSpaceMember {
  workspaceMemberId: string;
  role: string;
  firstName: string;
  lastName: string;
  email: string;
}

const WorkSpaceMembersList = () => {

  const workspaceId = UseWorkSpaceId();

  const [members, setMembers] = useState<WorkSpaceMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const [confirmDeleteMember, ConfirmationDialog] = UseConfirm(
    "Delete Member",
    "Are you sure you want to delete this member? This action cannot be undone.",
    "destructive"
  );


  // FETCH ALL WORKSPACE MEMBERS
  const fetchAllWorkSpaceMembers = async () => {

    setIsLoading(true);

    try {

      const { data } = await axios.get(`/api/workspaces/${workspaceId}/members`);

      if (data.success) {

        setMembers(data.workspaceMembers);

      }

    } catch (error) {

      console.error("Error fetching workspace members:", error);
      toast.add({
        type: "error",
        description: "Something went wrong while fetching workspace members.",
      });

    } finally {

      setIsLoading(false);

    }

  }


  // UPDATE A WORKSPACE MEMBER
  const handleUpdateMember = async (memberId: string, role: string) => {

    setIsUpdating(true);

    try {

      const { data } = await axios.patch(`/api/workspaces/${workspaceId}/members/${memberId}`, { role });

      if (data.success) {

        toast.add({
          type: "success",
          description: data.message,
        });

        fetchAllWorkSpaceMembers();

      }

    } catch (error) {

      console.error("Error updating workspace member:", error);

      if (axios.isAxiosError(error)) {

        toast.add({
          type: "error",
          description: error.response?.data?.error,
        });

      } else {

        toast.add({
          type: "error",
          description: "Something went wrong while updating workspace member.",
        });

      }

    } finally {
      setIsUpdating(false);
    }

  }

  // DELETE A WORKSPACE MEMBER
  const handleDeleteMember = async (memberId: string) => {

    const isConfirmed = await confirmDeleteMember();

    if (!isConfirmed) return;

    setIsDeleting(true);

    try {

      const { data } = await axios.delete(`/api/workspaces/${workspaceId}/members/${memberId}`);

      if (data.success) {

        toast.add({
          type: "success",
          description: data.message,
        });

        fetchAllWorkSpaceMembers();

      }

    } catch (error) {

      console.error("Error deleting workspace member:", error);

      if (axios.isAxiosError(error)) {

        toast.add({
          type: "error",
          description: error.response?.data?.error,
        });

      } else {

        toast.add({
          type: "error",
          description: "Something went wrong while deleting workspace member.",
        });

      }

    } finally {
      setIsDeleting(false);
    }

  }


  useEffect(() => {

    fetchAllWorkSpaceMembers();

  }, [workspaceId]);

  return (

    isLoading ? (

      <div className="flex items-center justify-center h-full">
        <Loader className="w-8 h-8 text-primary animate-spin" />
      </div>

    ) : (

      <Card className="w-full h-full border-none shadow-none">

        <ConfirmationDialog />

        <CardHeader className="flex flex-row items-center gap-x-4 p-7 space-y-0">

          {/* Back button */}
          <Button
            variant="ghost"
            render={<Link href={`/workspaces/${workspaceId}`} />}
            nativeButton={false}
          >
            &larr; Back
          </Button>

          <CardTitle className="text-xl font-bold">
            Workspace Members
          </CardTitle>

        </CardHeader>

        <div className="px-7">
          <Separator />
        </div>

        <CardContent>
          {
            members?.map((member: WorkSpaceMember, index) => (

              <div key={member.workspaceMemberId}>

                <div className="flex items-center gap-2">

                  <WorkSpaceMemberAvatar name={`${member.firstName[0]}${member.lastName[0]}`} />

                  <div className="flex flex-col">
                    <p className="text-sm font-medium">{member.firstName} {member.lastName}</p>
                    <p className="text-xs text-muted-foreground">{member.email}</p>
                  </div>

                  <DropdownMenu>

                    <DropdownMenuTrigger render={

                      <Button
                        variant="ghost"
                        size="icon"
                        className="ml-auto"
                      >
                        <MoreVerticalIcon className="size-4 text-muted-foreground" />
                      </Button>

                    }>

                    </DropdownMenuTrigger>

                    <DropdownMenuContent side="bottom" align="end">

                      <DropdownMenuItem disabled={isUpdating} className="font-medium" onClick={() => handleUpdateMember(member.workspaceMemberId, "ADMIN")}>
                        Set As Administrator
                      </DropdownMenuItem>

                      <DropdownMenuItem disabled={isUpdating} className="font-medium" onClick={() => handleUpdateMember(member.workspaceMemberId, "MEMBER")}>
                        Set As Member
                      </DropdownMenuItem>

                      <DropdownMenuItem disabled={isDeleting} className="font-medium text-amber-700" onClick={() => handleDeleteMember(member.workspaceMemberId)}>
                        Remove {member.firstName} {member.lastName}
                      </DropdownMenuItem>

                    </DropdownMenuContent>

                  </DropdownMenu>

                </div>

                {
                  index < members.length - 1 && (
                    <Separator className="my-4" />
                  )

                }

              </div>

            ))
          }
        </CardContent>

      </Card >
    )
  );

}

export default WorkSpaceMembersList
