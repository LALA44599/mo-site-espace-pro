
import React from 'react';
import { 
  Users, 
  Target, 
  Zap, 
  MapPin, 
  ArrowRight, 
  ChevronRight, 
  Briefcase, 
  GraduationCap, 
  Heart,
  Globe
} from 'lucide-react';

const Recrutement: React.FC = () => {
  const jobs = [
    { title: 'Technicien Hydraulique Atelier', location: 'La Chevrolière (44)', type: 'CDI', category: 'Technique' },
    { title: 'Commercial Itinérant – Secteur Sud-Ouest', location: 'Bordeaux (33)', type: 'CDI', category: 'Commerce' },
    { title: 'Expert Moteur Diesel Perkins', location: 'La Chevrolière (44)', type: 'CDI', category: 'Technique' },
    { title: 'Préparateur de commandes', location: 'Nantes (44)', type: 'CDD 6 mois', category: 'Logistique' },
  ];

  return (
    <div className="bg-white min-h-screen animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero Header - BOXED */}
        <section className="relative w-full h-[450px] flex items-center overflow-hidden rounded-b-[10px] shadow-xl mt-4">
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ 
              backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1600')" 
            }}
          />
          <div className="relative z-10 px-8 md:px-16 text-white">
            <span className="text-brand-teal font-black text-[12px] uppercase tracking-[0.4em] mb-4 block">Rejoindre Secodi</span>
            <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight leading-none">
              Construisons ensemble<br />la mobilité de demain
            </h1>
            <p className="text-base md:text-lg opacity-90 max-w-2xl font-medium leading-relaxed mb-10">
              Rejoignez un expert international de l'hydraulique et de la transmission. Nous recherchons des talents passionnés par la technique et le service client.
            </p>
            <button className="bg-brand-teal text-white px-10 py-4 rounded-lg font-black text-sm tracking-widest shadow-xl hover:bg-brand-blue transition-all">
              Découvrir nos opportunités
            </button>
          </div>
        </section>

        {/* Why Join Us */}
        <section className="py-24">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-black text-brand-black mb-4 uppercase tracking-tight">Pourquoi nous rejoindre ?</h2>
            <p className="text-brand-gray font-medium max-w-2xl mx-auto">
              Plus qu'une entreprise, Secodi est une communauté d'experts au sein de Fetis Group.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Target className="text-brand-teal" />, title: 'Innovation Technologique', desc: 'Travaillez sur les composants de pointe des plus grandes marques mondiales (Perkins, Danfoss, ZF).' },
              { icon: <Users className="text-brand-teal" />, title: 'Esprit de Groupe', desc: 'Bénéficiez de la force d\'un groupe international tout en gardant l\'agilité d\'une structure à taille humaine.' },
              { icon: <GraduationCap className="text-brand-teal" />, title: 'Formation Continue', desc: 'Nous investissons dans votre montée en compétences grâce à nos centres de formation certifiés.' }
            ].map((item, i) => (
              <div key={i} className="bg-[#f2f5f8] p-10 rounded-[15px] border border-gray-100 hover:bg-white hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm mb-8 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-lg font-black text-brand-black mb-4 uppercase tracking-tight">{item.title}</h3>
                <p className="text-sm text-brand-gray leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Jobs Listing - BOXED */}
        <section className="py-24 px-8 md:px-16 bg-brand-blue text-white rounded-[15px] shadow-2xl overflow-hidden relative mb-24">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32" />
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-3xl font-black mb-2 uppercase tracking-tight">Nos offres actuelles</h2>
                <p className="opacity-70 font-medium">Trouvez le poste qui correspond à votre expertise.</p>
              </div>
              <div className="flex gap-4">
                <button className="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-full border border-white/20 text-[11px] font-black transition-all">Tous les métiers</button>
                <button className="bg-brand-teal text-white px-6 py-2 rounded-full text-[11px] font-black transition-all">Technique</button>
              </div>
            </div>

            <div className="grid gap-4">
              {jobs.map((job, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6 flex flex-col md:flex-row justify-between items-center gap-6 hover:bg-white/10 transition-all group cursor-pointer">
                  <div className="flex items-center gap-6 flex-1">
                    <div className="w-12 h-12 rounded-lg bg-brand-teal/20 flex items-center justify-center text-brand-teal shrink-0">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black uppercase tracking-tight group-hover:text-brand-teal transition-colors">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 mt-1 opacity-60 text-xs font-bold uppercase tracking-widest">
                        <span className="flex items-center gap-1"><MapPin size={12} /> {job.location}</span>
                        <span className="flex items-center gap-1"><Zap size={12} /> {job.type}</span>
                      </div>
                    </div>
                  </div>
                  <button className="bg-white text-brand-blue px-8 py-3 rounded-lg font-black text-xs tracking-widest hover:bg-brand-teal hover:text-white transition-all flex items-center gap-2">
                    Postuler <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-16 p-10 bg-white/5 border border-white/10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-brand-teal text-white flex items-center justify-center shadow-lg">
                  <Heart size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase tracking-tight">Candidature Spontanée</h3>
                  <p className="opacity-70 text-sm font-medium">Votre profil ne correspond pas aux offres ? Écrivez-nous quand même !</p>
                </div>
              </div>
              <button className="bg-brand-teal text-white px-10 py-4 rounded-lg font-black text-sm tracking-widest shadow-xl hover:bg-white hover:text-brand-blue transition-all">
                Envoyer mon CV
              </button>
            </div>
          </div>
        </section>

        {/* Ambition Section */}
        <section className="py-24 border-t border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" alt="Secodi Team" className="w-full h-[500px] object-cover" />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 hidden md:block">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-brand-blue text-white rounded-lg flex items-center justify-center"><Globe size={24} /></div>
                  <div>
                    <p className="text-2xl font-black text-brand-blue">8 pays</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Présence mondiale</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-teal text-white rounded-lg flex items-center justify-center"><Users size={24} /></div>
                  <div>
                    <p className="text-2xl font-black text-brand-teal">850+</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Collaborateurs</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span className="text-brand-teal font-black text-[12px] uppercase tracking-[0.4em] mb-4 block">Fetis Group</span>
              <h2 className="text-4xl font-black text-brand-black mb-8 uppercase tracking-tight leading-tight">Une ambition internationale</h2>
              <p className="text-brand-gray text-lg leading-relaxed font-medium mb-8">
                En intégrant Secodi, vous rejoignez Fetis Group, acteur majeur de la mobilité décarbonée et de la puissance industrielle. Notre mission est d'accompagner la transformation technologique de nos clients à travers le monde.
              </p>
              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4 text-brand-black font-bold">
                  <ChevronRight size={20} className="text-brand-teal" />
                  <span>Valeurs d'excellence technique</span>
                </div>
                <div className="flex items-center gap-4 text-brand-black font-bold">
                  <ChevronRight size={20} className="text-brand-teal" />
                  <span>Responsabilité environnementale</span>
                </div>
                <div className="flex items-center gap-4 text-brand-black font-bold">
                  <ChevronRight size={20} className="text-brand-teal" />
                  <span>Équilibre vie pro / vie perso</span>
                </div>
              </div>
              <button className="text-brand-blue font-black tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all">
                Visiter le site Fetis Group <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Recrutement;
