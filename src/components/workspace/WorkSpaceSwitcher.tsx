'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import { Loader } from 'lucide-react'
import { RiAddCircleFill } from 'react-icons/ri'

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import WorkSpaceAvatar from './WorkSpaceAvatar'

import { useCreateWorkspaceModal } from '@/app/(dashboard)/workspaces/hooks/use-create-workspace-modal'
import useWorkSpaceId from '@/app/(dashboard)/workspaces/hooks/use-workspace-id'

import axios from 'axios'

// WORKSPACE INTERFACE
interface Workspace {
    workspaceId: string;
    name: string;
    imageUrl: string;
}

const NavigateWorkSpaces = () => {

    const router = useRouter()

    const workspaceId = useWorkSpaceId();

    const [workSpaces, setWorkSpaces] = useState<Workspace[]>([])
    const [loading, setLoading] = useState(true)
    const { openModal } = useCreateWorkspaceModal()

    const selectedWorkspace = workSpaces.find(
        (w: Workspace) => w.workspaceId === workspaceId
    )

    // FETCH ALL WORKSPACES
    const fetchWorkSpaces = async () => {

        setLoading(true)

        try {

            const { data } = await axios.get('/api/workspaces')
            setWorkSpaces(data.workspaces)

        } catch (error) {
            console.error("Error fetching workspaces:", error);

        } finally {
            setLoading(false);
        }

    }

    const onWorkSpaceSelect = (workspaceId: string) => {
        router.push(`/workspaces/${workspaceId}`)
    }

    useEffect(() => {
        fetchWorkSpaces()
    }, [workspaceId])  // REFRESH WORKSPACES WHEN THE SELECTED WORKSPACE CHANGES


    return (

        loading ? (
            <div className="flex justify-left items-center gap-x-2">
                <Loader className="animate-spin" />
                <p className="text-sm text-neutral-500">Loading Workspaces...</p>
            </div>

        ) : (
            <div className="flex flex-col gap-y-2">

                <div className="flex items-center justify-between">
                    <p className="text-sm uppercase text-neutral-500">Workspaces</p>
                    <RiAddCircleFill onClick={openModal} className="text-neutral-500 size-5 cursor-pointer hover:opacity-75 transition-opacity" />
                </div>

                {/* ON SELECT ITEM CHANGE IT PASSES THE VALUE TO SELECT WHICH IS PASSED TO onWorkSpaceSelect() */}
                <Select onValueChange={(value) => onWorkSpaceSelect(value as string)}>

                    <SelectTrigger className="w-full bg-neutral-200 font-medium p-1">
                        <SelectValue placeholder="No Workspace Selected">
                            {selectedWorkspace && (
                                <div className="flex justify-start items-center gap-3 font-medium">
                                    <WorkSpaceAvatar name={selectedWorkspace.name} imageUrl={selectedWorkspace.imageUrl} />
                                    <span className="truncate">{selectedWorkspace.name}</span>
                                </div>
                            )}
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>

                        {
                            workSpaces.map((workspace: Workspace) => (
                                <SelectItem key={workspace.workspaceId} value={workspace.workspaceId} >

                                    <div className="flex justify-start items-center gap-3 font-medium">
                                        <WorkSpaceAvatar name={workspace.name} imageUrl={workspace.imageUrl} />
                                        <span className="truncate">{workspace.name}</span>
                                    </div>

                                </SelectItem>
                            ))
                        }

                    </SelectContent>

                </Select>

            </div>
        )

    )
}

export default NavigateWorkSpaces
