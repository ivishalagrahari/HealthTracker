import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft, Upload, Save } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function Profile() {
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/auth/user', { credentials: 'include' });
        if (res.ok) {
          const user = await res.json();
          setFormData({
            name: user.name || '',
            email: user.email || '',
            bio: user.bio || '',
          });
          if (user.profilePhoto) {
            setPhotoPreview(user.profilePhoto);
          }
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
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

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          bio: formData.bio,
          profilePhoto: photoPreview,
        })
      });

      if (res.ok) {
        toast.success('Profile updated successfully! ✓');
        setTimeout(() => setLocation('/settings'), 500);
      } else {
        toast.error('Failed to update profile');
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error('Error saving profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] min-h-screen pb-24">
        <div className="text-[#B0C4DE] text-center py-12">🔄 Loading...</div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] min-h-screen pb-24">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-gradient-to-b from-[#0A1A2F] to-[#0D2847]/50 backdrop-blur-sm border-b border-white/10 px-4 py-4 flex items-center gap-3">
        <button
          onClick={() => setLocation('/settings')}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
          data-testid="button-back-profile"
        >
          <ChevronLeft className="w-6 h-6 text-[#F2B43B]" />
        </button>
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="text-2xl flex-shrink-0">🍌</div>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-white truncate">Profile Settings</h1>
            <p className="text-xs text-[#F2B43B] font-semibold">Edit your details</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Photo Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#1A66FF]/20 to-[#0E4B91]/10 rounded-3xl border border-[#1A66FF]/30 p-6 flex flex-col items-center"
        >
          <div className="relative">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-[#F2B43B]/50 shadow-lg"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#F2B43B] to-[#1A66FF] flex items-center justify-center text-6xl font-bold text-white shadow-lg">
                {formData.name.charAt(0) || '👤'}
              </div>
            )}
            <label
              htmlFor="photo-input"
              className="absolute bottom-0 right-0 bg-[#F2B43B] hover:bg-[#E5A82A] text-[#0A1A2F] p-2 rounded-full cursor-pointer shadow-lg transition-colors"
              data-testid="button-upload-photo"
            >
              <Upload size={20} />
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
          <p className="text-xs text-[#88A0BB] mt-3 text-center">Click the upload button to change your photo</p>
        </motion.div>

        {/* Form Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          {/* Name */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
            <label className="text-sm font-semibold text-[#F2B43B] mb-2 block">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your name"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-[#88A0BB] focus:outline-none focus:border-[#1A66FF] transition-colors"
              data-testid="input-name"
            />
          </div>

          {/* Email */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
            <label className="text-sm font-semibold text-[#F2B43B] mb-2 block">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="your.email@example.com"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-[#88A0BB] focus:outline-none focus:border-[#1A66FF] transition-colors"
              data-testid="input-email"
            />
          </div>

          {/* Bio */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
            <label className="text-sm font-semibold text-[#F2B43B] mb-2 block">Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              placeholder="Tell us about yourself..."
              maxLength={150}
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-[#88A0BB] focus:outline-none focus:border-[#1A66FF] transition-colors resize-none"
              data-testid="input-bio"
            />
            <p className="text-xs text-[#88A0BB] mt-2">{formData.bio.length}/150 characters</p>
          </div>
        </motion.div>

        {/* Save Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] disabled:opacity-50 text-[#0A1A2F] font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          data-testid="button-save-profile"
        >
          <Save size={20} />
          {saving ? 'Saving...' : 'Save Profile'}
        </motion.button>
      </div>
    </div>
  );
}
