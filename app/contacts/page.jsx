import ContactList from '@/components/Contact_list'
import Contact_stats from '@/components/Contact_stats'
import { Button } from '@/components/ui/button'
import Link from 'next/link'



const page = () => {

  return (
    <div className='container mx-auto max-w-4xl my-5'>
        <div>
            <Link href={'/'}>
                <Button variant={'outline'} size='lg' className={'bg-transparent'}>Back To Home</Button>
            </Link>
            <Contact_stats ></Contact_stats>
            <ContactList></ContactList>
        </div>
    </div>
  )
}

export default page