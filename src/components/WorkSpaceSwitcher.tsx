'use client'
import { useEffect, useState } from 'react'

import { Loader } from 'lucide-react'
import { RiAddCircleFill } from 'react-icons/ri'

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import axios from 'axios'
import WorkSpace from './WorkSpace'

// WORKSPACE INTERFACE
interface Workspace {
    workspaceId: string;
    name: string;
    imageUrl: string;
}

const NavigateWorkSpaces = () => {

    const [workSpaces, setWorkSpaces] = useState<Workspace[]>([])
    const [loading, setLoading] = useState(true)

    // FETCH ALL WORKSPACES
    const fetchWorkSpaces = async () => {

        setLoading(true)

        try {

            const { data } = await axios.get('/api/workspaces')
            setWorkSpaces(data.workspaces)
            console.log("Fetched Workspaces:", data)

        } catch (error) {
            console.error("Error fetching workspaces:", error);

        } finally {
            setLoading(false);
        }

    }

    useEffect(() => {
        fetchWorkSpaces()
    }, [])

    return (

        loading ? (
            <Loader className="animate-spin" />

        ) : (
            <div className="flex flex-col gap-y-2">

                <div className="flex items-center justify-between">
                    <p className="text-sm uppercase text-neutral-500">Workspaces</p>
                    <RiAddCircleFill className="text-neutral-500 size-5 cursor-pointer hover:opacity-75 transition-opacity" />
                </div>

                <Select>

                    <SelectTrigger className="w-full bg-neutral-200 font-medium p-1">
                        <SelectValue placeholder="No Workspace Selected" />
                    </SelectTrigger>
                    <SelectContent>

                        {
                            workSpaces.map((workspace : Workspace) => (
                                <SelectItem key={workspace.workspaceId} value={workspace.workspaceId}>

                                    <div className="flex justify-start items-center gap-3 font-medium">
                                        <WorkSpace name={workspace.name} imageUrl={workspace.imageUrl} />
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
