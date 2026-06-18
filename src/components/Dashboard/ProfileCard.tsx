import React, { useState } from 'react';
import { User } from '../../types';
import { Edit3, Briefcase, GraduationCap, Award, BadgeCheck } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader } from '../ui/card';

interface ProfileCardProps {
  user: User;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  // Load saved avatar
  React.useEffect(() => {
    const saved = localStorage.getItem(`profile_${user.email}`);
    if (saved) {
      const parsed = JSON.parse(saved);
      setAvatarUrl(parsed.avatar_url || null);
    }
  }, [user.email]);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const url = reader.result as string;
        setAvatarUrl(url);
        localStorage.setItem(`profile_${user.email}`, JSON.stringify({ avatar_url: url }));
      };
      reader.readAsDataURL(file);
    }
  };

  const initials = user.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="overflow-hidden rounded-none border border-slate-200 bg-white shadow-md">
      <div className="relative h-24 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500">
        {coverUrl && <img src={coverUrl} alt="Cover" className="h-full w-full object-cover" />}
        <div className="absolute right-2 top-2">
          <Button
            variant="ghost"
            size="sm"
            className="rounded-none bg-white/20 text-white hover:bg-white/40"
            onClick={() => setIsEditing(!isEditing)}
          >
            <Edit3 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <CardHeader className="relative pb-0 pt-0">
        <div className="flex items-end gap-4 px-6 -mt-10">
          <div className="relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Profile"
                className="h-20 w-20 rounded-none border-4 border-white object-cover shadow-lg"
              />
            ) : (
              <div className="h-20 w-20 rounded-none border-4 border-white bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">{initials}</span>
              </div>
            )}
            {isEditing && (
              <label className="absolute bottom-0 right-0 h-8 w-8 cursor-pointer rounded-none bg-blue-500 flex items-center justify-center hover:bg-blue-600">
                <Edit3 className="h-4 w-4 text-white" />
                <input type="file" className="hidden" accept="image/*" onChange={handleAvatarUpload} />
              </label>
            )}
          </div>

          <div className="pb-1">
            <h3 className="text-xl font-bold text-slate-900">{user.name}</h3>
            <p className="text-sm text-slate-600">
              Estudante na DenyCode Learning Platform
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-slate-700">
            <Briefcase className="h-4 w-4 text-slate-500" />
            <span className="text-sm">Estudante</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <GraduationCap className="h-4 w-4 text-slate-500" />
            <span className="text-sm">Aprendendo Desenvolvimento de Software</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
          <div className="text-center p-2">
            <p className="text-lg font-bold text-slate-900">{user.completedLessons.length}</p>
            <p className="text-xs text-slate-600">Licoes concluídas</p>
          </div>
          <div className="text-center p-2">
            <p className="text-lg font-bold text-emerald-600">{user.progress.totalScore}</p>
            <p className="text-xs text-slate-600">Pontos</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
