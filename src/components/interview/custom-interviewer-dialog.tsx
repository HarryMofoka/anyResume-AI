'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { InterviewerConfig } from '@/types/interview';

interface CustomInterviewerDialogProps {
  onAdd: (config: InterviewerConfig) => void;
  trigger: React.ReactNode;
}

/**
 * CustomInterviewerDialog component/function.
 * Handles core logic or rendering for this module.
 */
export function CustomInterviewerDialog({ onAdd, trigger }: CustomInterviewerDialogProps) {
    const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [bio, setBio] = useState('');
  const [style, setStyle] = useState('');
  const [focusAreas, setFocusAreas] = useState('');
  const [personality, setPersonality] = useState('');

  const handleAdd = () => {
    if (!name.trim() || !focusAreas.trim()) return;

    const config: InterviewerConfig = {
      type: `custom_${Date.now()}`,
      name: name.trim(),
      title: jobTitle.trim() || name.trim(),
      avatar: 'custom',
      bio: bio.trim(),
      style: style.trim() || '根据考察维度灵活提问',
      focusAreas: focusAreas.split(/[,，]/).map((s) => s.trim()).filter(Boolean),
      personality: personality.trim() || '专业、客观',
      systemPrompt: '',
    };

    onAdd(config);
    setOpen(false);
    setName('');
    setJobTitle('');
    setBio('');
    setStyle('');
    setFocusAreas('');
    setPersonality('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{"Custom Interviewer"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-1">
            <Label>{"Name"}</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={"e.g., Product Director"} />
          </div>
          <div className="space-y-1">
            <Label>{"Job Title"}</Label>
            <Input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} placeholder={"e.g., VP of Product"} />
          </div>
          <div className="space-y-1">
            <Label>{"Bio"}</Label>
            <Textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder={"Describe the interviewer's background..."} />
          </div>
          <div className="space-y-1">
            <Label>{"Interview Style"}</Label>
            <Input value={style} onChange={(e) => setStyle(e.target.value)} placeholder={"Describe the questioning style..."} />
          </div>
          <div className="space-y-1">
            <Label>{"Focus Areas (comma separated)"}</Label>
            <Input value={focusAreas} onChange={(e) => setFocusAreas(e.target.value)} placeholder={"e.g., Product Thinking, Data Analysis, User Insights"} />
          </div>
          <div className="space-y-1">
            <Label>{"Personality"}</Label>
            <Input value={personality} onChange={(e) => setPersonality(e.target.value)} placeholder={"e.g., Rigorous, detail-oriented"} />
          </div>
          <Button onClick={handleAdd} disabled={!name.trim() || !focusAreas.trim()} className="w-full bg-brand hover:bg-brand-hover">
            {"Add"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
