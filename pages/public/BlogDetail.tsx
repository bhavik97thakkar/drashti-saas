import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { SEOHead, Button } from '../../components/Common';
import { cms } from '../../services/cms';
import { Calendar, User, Tag, ArrowLeft, Facebook, Twitter, Linkedin, Share2, ImageOff } from 'lucide-react';

const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const blog = cms.getBlogBySlug(slug || '');
  const recentPosts = cms.getBlogs().filter(b => b.id !== blog?.id).slice(0, 3);
  const [imgError, setImgError] = useState(false);

  if (!blog) return <Layout><div className="pt-32 pb-20 text-center text-xl text-gray-500">Article Not Found</div></Layout>;

  return (
    <Layout>
      <SEOHead title={blog.title} description={blog.excerpt} />
      
      {/* Hero Image */}
      <div className="relative h-[60vh] min-h-[400px] bg-gray-900">
        {!imgError ? (
           <img 
             src={blog.image} 
             alt={blog.title} 
             className="w-full h-full object-cover fixed top-0 left-0 z-0 opacity-80" 
             onError={() => setImgError(true)}
           />
        ) : (
           <div className="fixed top-0 left-0 w-full h-full z-0 flex items-center justify-center bg-gray-800 text-gray-500">
              <div className="text-center">
                 <ImageOff size={64} className="mx-auto mb-4 opacity-50" />
                 <p className="text-xl">Image Unavailable</p>
              </div>
           </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
        <div className="absolute inset-0 z-20 flex items-center justify-center">
            <div className="container mx-auto px-4 text-center">
                <span className="inline-block bg-accent text-white px-3 py-1 rounded-full text-sm font-bold mb-4 uppercase tracking-wider">{blog.tags[0]}</span>
                <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight max-w-4xl mx-auto drop-shadow-lg">{blog.title}</h1>
                <div className="flex items-center justify-center gap-6 text-gray-300 text-sm md:text-base">
                    <div className="flex items-center gap-2">
                        <User size={18} /> {blog.author}
                    </div>
                    <div className="flex items-center gap-2">
                        <Calendar size={18} /> {new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="bg-white relative z-30 -mt-20 rounded-t-3xl pt-12 pb-20">
        <div className="container mx-auto px-4 max-w-5xl">
            <div className="flex flex-col lg:flex-row gap-12">
                {/* Main Content */}
                <div className="lg:w-2/3">
                    <Link to="/blog" className="inline-flex items-center text-primary font-bold mb-8 hover:underline"><ArrowLeft size={16} className="mr-2" /> Back to Blog</Link>
                    
                    <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-bold prose-a:text-primary prose-img:rounded-xl">
                        <p className="lead text-xl text-gray-600 mb-8 font-serif italic border-l-4 border-accent pl-4">{blog.excerpt}</p>
                        {/* Simulating rich text content by splitting paragraphs if needed, or just rendering text */}
                        <div className="whitespace-pre-line text-gray-800 leading-relaxed">
                            {blog.content}
                        </div>
                        
                        {/* Placeholder Content extension to make it look like a real blog */}
                        <h3 className="text-2xl font-bold mt-10 mb-4 text-gray-900">Why this matters for Navi Mumbai Real Estate</h3>
                        <p className="text-gray-700 leading-relaxed mb-6">
                            The real estate landscape in Navi Mumbai is constantly evolving. With new infrastructure projects like the Navi Mumbai International Airport and MTHL, connectivity is improving, driving demand in previously less accessible areas like Ulwe and Dronagiri. For potential homebuyers and investors, understanding these micro-market trends is crucial for making informed decisions.
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                            Whether you are looking for a sea-facing apartment in Palm Beach Road, Vashi or a spacious commercial office in CBD Belapur, keeping an eye on these developments will help you secure the best deals.
                        </p>
                    </div>

                    <div className="mt-10 pt-8 border-t border-gray-100 flex flex-wrap gap-2">
                        {blog.tags.map(tag => (
                            <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                                <Tag size={14} /> {tag}
                            </span>
                        ))}
                    </div>
                    
                    <div className="mt-12 p-8 bg-slate-50 rounded-2xl border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Share2 size={20} /> Share this article</h3>
                        <div className="flex gap-4">
                            <button className="bg-[#1877F2] text-white p-3 rounded-full hover:opacity-90 transition-opacity"><Facebook size={20} /></button>
                            <button className="bg-[#1DA1F2] text-white p-3 rounded-full hover:opacity-90 transition-opacity"><Twitter size={20} /></button>
                            <button className="bg-[#0A66C2] text-white p-3 rounded-full hover:opacity-90 transition-opacity"><Linkedin size={20} /></button>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="lg:w-1/3 space-y-8">
                    <div className="sticky top-32">
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-8">
                            <h3 className="font-serif font-bold text-xl mb-4">About the Author</h3>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                                   <img src={`https://ui-avatars.com/api/?name=${blog.author}&background=random`} alt={blog.author} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900">{blog.author}</div>
                                    <div className="text-xs text-gray-500">Real Estate Specialist</div>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600">Expert insights on the Navi Mumbai property market, specializing in emerging hubs and investment opportunities.</p>
                        </div>

                        <div>
                            <h3 className="font-serif font-bold text-xl mb-6">Recent Articles</h3>
                            <div className="space-y-6">
                                {recentPosts.map(post => (
                                    <Link key={post.id} to={`/blog/${post.slug}`} className="flex gap-4 group">
                                        <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-gray-100 relative">
                                            <img 
                                              src={post.image} 
                                              alt={post.title} 
                                              className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                                              onError={(e) => {
                                                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=200&q=80';
                                              }}
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-800 leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h4>
                                            <span className="text-xs text-gray-500">{new Date(post.date).toLocaleDateString()}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </Layout>
  );
};

export default BlogDetail;