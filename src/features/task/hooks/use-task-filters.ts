import { parseAsString, parseAsStringEnum, useQueryStates } from 'nuqs'
import { TaskStatus } from '../types/taskStatus'

const useTaskFilters = () => {
    return useQueryStates({
        assigneeId: parseAsString,
        status: parseAsStringEnum(Object.values(TaskStatus)),
        projectId: parseAsString,
        search: parseAsString,
        dueDate: parseAsString,
    })
}

export default useTaskFilters
