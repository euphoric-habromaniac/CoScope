import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const teamMembers = [
    {
      name: "Pranjal",
      role: "Captain & Project Lead",
      description: "Leading backend architecture and project coordination. Passionate about creating scalable, user-focused solutions.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200",
      bgColor: "bg-warm-blue",
      roleColor: "text-primary-medium"
    },
    {
      name: "Divyansh",
      role: "Frontend Development Lead",
      description: "Crafting beautiful, intuitive user interfaces with a focus on accessibility and user experience design.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200",
      bgColor: "bg-warm-green",
      roleColor: "text-green-600"
    },
    {
      name: "Gaurav",
      role: "Research & Content Strategy",
      description: "Developing evidence-based content and ensuring our screening tools are grounded in current research.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200",
      bgColor: "bg-yellow-50",
      roleColor: "text-yellow-600"
    },
    {
      name: "Debashish",
      role: "Frontend & UX Development",
      description: "Focusing on user experience optimization and creating seamless, empathetic interaction flows.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200",
      bgColor: "bg-purple-50",
      roleColor: "text-purple-600"
    },
    {
      name: "Abhay",
      role: "Frontend & CSS Specialist",
      description: "Ensuring responsive design excellence and pixel-perfect implementation across all devices.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200",
      bgColor: "bg-blue-50",
      roleColor: "text-blue-600"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary-dark mb-4">About Team GhostStack</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're a passionate team of developers and researchers committed to making mental health screening accessible and supportive for everyone
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className={`${member.bgColor} shadow-lg hover:shadow-xl transition-shadow duration-300`}>
              <CardContent className="p-8 text-center">
                <img 
                  src={member.image} 
                  alt={`Professional headshot of ${member.name}`}
                  className="w-24 h-24 rounded-full mx-auto mb-6 object-cover" 
                />
                <h3 className="text-xl font-semibold text-primary-dark mb-2">{member.name}</h3>
                <p className={`${member.roleColor} font-medium mb-3`}>{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-primary-light to-primary-medium text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg max-w-4xl mx-auto">
                We believe that early identification and support can transform lives. Sahayata represents our commitment to making comprehensive developmental screening accessible, confidential, and empowering for individuals, families, and educators worldwide.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
