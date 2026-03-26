import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Project } from '@/types'
import { cn } from '@/lib/utils'
import { MapPin, ArrowUpRight } from 'lucide-react'

interface ProjectCardProps {
  project: Project
  className?: string
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, className }) => {
  return (
    <Link 
      href={`/projects/${project.slug}`}
      className={cn('group bg-white rounded-card border border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 h-full flex flex-col', className)}
    >
      <div className="relative h-40 md:h-64 overflow-hidden">
        <Image 
          src={project.after} 
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="text-green-400" size={20} />
        </div>
        <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4">
          <span className="inline-block bg-gold-400 text-neutral-900 text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-2xl backdrop-blur-md">
            {project.service.replace('-', ' ')}
          </span>
        </div>
      </div>
      
      <div className="p-3 md:p-6 flex-grow flex flex-col">
        <h3 className="font-display font-bold text-sm md:text-lg text-neutral-900 mb-1 md:mb-2 group-hover:text-green-400 transition-colors line-clamp-1">
          {project.title}
        </h3>
        <p className="font-body text-xs text-neutral-500 mb-4 flex items-center gap-1">
          <MapPin size={12} className="text-green-400" />
          {project.location}
        </p>
        <p className="font-body text-[11px] md:text-[13px] text-neutral-600 line-clamp-2 leading-relaxed hidden xs:block">
          {project.summary}
        </p>
      </div>
    </Link>
  )
}

export { ProjectCard }
