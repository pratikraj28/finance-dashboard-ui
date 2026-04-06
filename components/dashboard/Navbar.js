'use client';

import { useDashboard } from '@/context/DashboardContext';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Wallet, User, Shield } from 'lucide-react';

export default function Navbar() {
  const { role, setRole } = useDashboard();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Wallet className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Finance Dashboard</span>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Role Switcher */}
          <Select value={role} onValueChange={setRole}>
            <SelectTrigger className="w-[140px] border-border bg-secondary">
              <div className="flex items-center gap-2">
                {role === 'admin' ? (
                  <Shield className="h-4 w-4 text-primary" />
                ) : (
                  <User className="h-4 w-4 text-muted-foreground" />
                )}
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="viewer">Viewer</SelectItem>
            </SelectContent>
          </Select>

          {/* Profile Avatar */}
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary ring-2 ring-border transition-all hover:ring-primary">
            <User className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </div>
    </header>
  );
}
