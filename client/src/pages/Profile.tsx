import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft, Save, User, Mail, FileText, Camera } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useApp } from '@/lib/app-context';

export default function Profile() {
  const [, setLocation] = useLocation();
  const { user } = useApp();
  const [saving, setSaving] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
  });

  useEffect(() => {
    if (user) {
      const savedUsers = localStorage.getItem('primemen_users');
      if (savedUsers) {
        const users = JSON.parse(savedUsers);
        const currentUser = users.find((u: any) => u.id === user.id);
        if (currentUser) {
          setFormData({
            name: currentUser.name || '',
            email: currentUser.email || '',
            bio: currentUser.bio || '',
          });
          if (currentUser.profilePhoto) {
            setPhotoPreview(currentUser.profilePhoto);
          }
        }
      }
    }
  }, [user]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Image must be less than 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setPhotoPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!user) return;
    
    setSaving(true);
    
    setTimeout(() => {
      const savedUsers = localStorage.getItem('primemen_users');
      if (savedUsers) {
        const users = JSON.parse(savedUsers);
        const userIndex = users.findIndex((u: any) => u.id === user.id);
        if (userIndex >= 0) {
          users[userIndex] = {
            ...users[userIndex],
            name: formData.name,
            email: formData.email,
            bio: formData.bio,
            profilePhoto: photoPreview,
          };
          localStorage.setItem('primemen_users', JSON.stringify(users));
          
          const currentUser = JSON.parse(localStorage.getItem('primemen_user') || '{}');
          currentUser.name = formData.name;
          localStorage.setItem('primemen_user', JSON.stringify(currentUser));
        }
      }
      
      toast.success('Profile updated successfully!');
      setSaving(false);
      setTimeout(() => setLocation('/settings'), 500);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 text-white px-5 pt-6 pb-20">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => setLocation('/settings')}
            className="p-2 -ml-2 hover:bg-white/10 rounded-lg transition-colors"
            data-testid="button-back-profile"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-bold">Edit Profile</h1>
            <p className="text-blue-200 text-sm">Update your personal details</p>
          </div>
        </div>
      </div>

      {/* Profile Photo */}
      <div className="px-4 -mt-16">
        <Card className="bg-white rounded-2xl p-6 shadow-sm border-0 flex flex-col items-center">
          <div className="relative mb-4">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Profile"
                className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg">
                {formData.name.charAt(0).toUpperCase() || <User size={40} />}
              </div>
            )}
            <label
              htmlFor="photo-input"
              className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-full cursor-pointer shadow-lg transition-colors"
              data-testid="button-upload-photo"
            >
              <Camera size={18} />
            </label>
            <input
              id="photo-input"
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
              data-testid="input-photo"
            />
          </div>
          <p className="text-sm text-gray-500">Tap the camera icon to add photo</p>
        </Card>
      </div>

      {/* Form Fields */}
      <div className="px-4 mt-4 space-y-4">
        {/* Name */}
        <Card className="bg-white rounded-2xl p-4 shadow-sm border-0">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
            <User size={16} className="text-blue-600" />
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter your name"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            data-testid="input-name"
          />
        </Card>

        {/* Email */}
        <Card className="bg-white rounded-2xl p-4 shadow-sm border-0">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
            <Mail size={16} className="text-blue-600" />
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="your.email@example.com"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            data-testid="input-email"
          />
        </Card>

        {/* Bio */}
        <Card className="bg-white rounded-2xl p-4 shadow-sm border-0">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
            <FileText size={16} className="text-blue-600" />
            Bio
          </label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleInputChange}
            placeholder="Tell us about yourself..."
            maxLength={150}
            rows={3}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            data-testid="input-bio"
          />
          <p className="text-xs text-gray-400 mt-2 text-right">{formData.bio.length}/150 characters</p>
        </Card>
      </div>

      {/* Save Button */}
      <div className="px-4 mt-6">
        <Button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold h-12 rounded-xl transition-all"
          data-testid="button-save-profile"
        >
          <Save size={20} className="mr-2" />
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </div>
  );
}
