

export async function generateMetadata({params}){
     const { slag } = await params;
     return{
        title: `Blog ${slag}`,
        description : 'blog description'
     }
}


const Blog = async ({ params }) => {
  const { slag } = await params;

  return <div>Blog {slag}</div>;
};

export default Blog;
