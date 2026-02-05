interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
}

export default function ProjectCard({
  title,
  category,
  image,
}: ProjectCardProps) {
  return (
    <div className="group relative aspect-[4/3] overflow-hidden cursor-pointer bg-charcoal-light">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${image})` }}
      />

      {/* Default gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent transition-opacity duration-500" />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-amber/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Corner accent */}
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-amber/0 group-hover:border-amber/60 transition-all duration-500" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-500">
        <span className="text-amber text-xs font-semibold uppercase tracking-[0.2em]">
          {category}
        </span>
        <h3 className="font-heading text-2xl text-white tracking-wider mt-1">
          {title}
        </h3>
        <div className="w-8 h-0.5 bg-amber mt-3 transition-all duration-500 group-hover:w-16" />
      </div>
    </div>
  );
}
