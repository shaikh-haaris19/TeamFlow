
import { getClerkId } from '@/lib/auth';

import TaskDetailsPageClient from './client'

const TaskDetailsPage = async () => {

    const userId = await getClerkId();

    return <TaskDetailsPageClient />

}

export default TaskDetailsPage
