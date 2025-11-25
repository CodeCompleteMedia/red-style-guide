import React, { useState } from 'react';
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarHeader, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupLabel, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton, 
  SidebarFooter,
  SidebarTrigger
} from '../components/ui/sidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { 
    LayoutDashboard, 
    Settings, 
    Users, 
    FileText, 
    LogOut, 
    CreditCard,
    Search,
    Inbox,
    Mail,
    Lock
} from 'lucide-react';
import { cn } from '../lib/utils';

// Demo container for isolated components
const ComponentSection = ({ title, description, children, className }: { title: string, description: string, children?: React.ReactNode, className?: string }) => (
    <section className="space-y-6">
        <div className="space-y-2">
            <div className="flex items-center gap-3">
                <div className="h-6 w-1 rounded-full bg-gradient-to-b from-[#B91C1C] to-[#FBBF24]" />
                <h3 className="text-2xl font-serif font-bold text-gray-900">{title}</h3>
            </div>
            <p className="text-base text-gray-500 font-sans max-w-3xl pl-4">{description}</p>
        </div>
        <div className={cn("rounded-2xl border border-gray-200/60 bg-white/50 backdrop-blur-sm shadow-sm ring-1 ring-black/5 overflow-hidden", className)}>
            {children}
        </div>
    </section>
);

export function ComponentLibrary() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-gray-50/50 relative overflow-hidden">
       
       {/* Subtle Mesh Gradient Background */}
       <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-gradient-to-bl from-red-50/60 via-amber-50/20 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />
       <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-gradient-to-tr from-gray-200/40 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />

       <div className="max-w-7xl mx-auto p-8 pb-4 space-y-4">
         <h2 className="text-4xl font-serif font-bold text-gray-900">Component Library</h2>
         <p className="text-lg text-gray-600 font-sans max-w-2xl">
            A comprehensive collection of reusable UI components adhering to our design system. 
            Each component is built for accessibility and responsiveness.
         </p>
       </div>

       <div className="max-w-7xl mx-auto p-8 space-y-24">
            
            {/* Sidebar Component Demo */}
            <ComponentSection 
                title="Sidebar Navigation" 
                description="A responsive, collapsible sidebar inspired by Shadcn UI. It supports collapsible states, groups, and mobile drawer functionality. Notice the gradient active states."
                className="h-[600px] flex bg-white shadow-xl shadow-gray-200/50 border-0"
            >
                 <SidebarProvider defaultOpen={true}>
                    <Sidebar className="border-r border-gray-200 bg-white h-full shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)] z-10">
                        <SidebarHeader className="h-16 flex flex-row items-center justify-between border-b border-gray-50">
                            <div className="flex items-center gap-3 px-2 overflow-hidden">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#B91C1C] to-[#D97706] flex items-center justify-center text-white font-serif font-bold shrink-0 shadow-md">
                                    B
                                </div>
                                <span className="font-serif font-bold text-lg truncate group-data-[collapsible=icon]:hidden text-gray-900">BrandApp</span>
                            </div>
                        </SidebarHeader>

                        <SidebarContent className="py-4">
                            <SidebarGroup>
                                <SidebarGroupLabel>Platform</SidebarGroupLabel>
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton 
                                            isActive={activeTab === 'dashboard'} 
                                            onClick={() => setActiveTab('dashboard')}
                                            icon={LayoutDashboard}
                                        >
                                            Dashboard
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton 
                                            isActive={activeTab === 'users'} 
                                            onClick={() => setActiveTab('users')}
                                            icon={Users}
                                        >
                                            Team Members
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton 
                                            isActive={activeTab === 'inbox'} 
                                            onClick={() => setActiveTab('inbox')}
                                            icon={Inbox}
                                        >
                                            Inbox <span className="ml-auto text-[10px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">3</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroup>

                            <SidebarGroup>
                                <SidebarGroupLabel>Configuration</SidebarGroupLabel>
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton icon={FileText}>Reports</SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton icon={CreditCard}>Billing</SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton icon={Settings}>Settings</SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroup>
                        </SidebarContent>

                        <SidebarFooter className="border-t border-gray-50 pb-6">
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton icon={LogOut} className="text-gray-500 hover:text-red-600 hover:bg-red-50/50">
                                        Sign Out
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarFooter>
                    </Sidebar>

                    {/* Main Content Area of the Demo */}
                    <main className="flex-1 flex flex-col min-w-0 bg-gray-50/30 h-full overflow-hidden">
                        <header className="h-16 border-b border-gray-200/50 bg-white/80 backdrop-blur-sm shrink-0 flex items-center px-6 gap-4 justify-between">
                             <div className="flex items-center gap-4">
                                <SidebarTrigger className="text-gray-500 hover:text-gray-900" />
                                <div className="h-6 w-px bg-gray-200 mx-2" />
                                <h3 className="text-sm font-bold text-gray-900 capitalize font-sans tracking-tight">{activeTab}</h3>
                             </div>
                             <div className="flex items-center gap-4">
                                 <div className="relative hidden sm:block">
                                     <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                     <input 
                                        type="text" 
                                        placeholder="Search..." 
                                        className="h-9 w-64 rounded-full bg-gray-100 border-none pl-9 text-sm focus:ring-2 focus:ring-[#B91C1C]/20 transition-all" 
                                     />
                                 </div>
                                 <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-gray-900/20 border-2 border-white ring-1 ring-gray-100">
                                     JD
                                 </div>
                             </div>
                        </header>
                        <div className="flex-1 p-8 overflow-auto">
                            <div className="max-w-5xl mx-auto space-y-8">
                                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-red-50/50 to-transparent rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
                                    <h1 className="text-3xl font-serif font-bold text-gray-900 mb-3 capitalize relative z-10">
                                        Welcome back, User
                                    </h1>
                                    <p className="text-gray-500 text-lg font-sans relative z-10">
                                        This demo container isolates the sidebar context. Try collapsing the sidebar or switching tabs.
                                    </p>
                                </div>
                                <div className="grid grid-cols-3 gap-6">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="h-32 bg-white rounded-xl border border-gray-200/60 shadow-sm p-6 flex flex-col justify-between group hover:border-red-100 hover:shadow-md transition-all duration-300">
                                            <div className="w-10 h-10 rounded-full bg-red-50 text-[#B91C1C] flex items-center justify-center group-hover:scale-110 transition-transform">
                                                <LayoutDashboard className="w-5 h-5" />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="text-sm text-gray-500 font-medium">Total Metric {i}</div>
                                                <div className="text-2xl font-bold text-gray-900">2,34{i}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </main>
                </SidebarProvider>
            </ComponentSection>

            {/* Form Fields Section */}
            <ComponentSection 
                title="Form Inputs" 
                description="Input fields, textareas, and labels used to gather user data. Includes states for default, focus, disabled, and error handling with modern focus rings."
                className="p-10 bg-white"
            >
                <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
                    
                    {/* Basic Inputs */}
                    <div className="space-y-8">
                        <h4 className="font-serif font-bold text-lg text-gray-900 border-b border-gray-100 pb-3 mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" /> Text Inputs
                        </h4>
                        
                        <div className="grid w-full max-w-sm items-center gap-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input type="email" id="email" placeholder="name@example.com" />
                        </div>

                        <div className="grid w-full max-w-sm items-center gap-2">
                            <Label htmlFor="username">Username</Label>
                            <Input type="text" id="username" placeholder="@username" />
                            <p className="text-[0.8rem] text-gray-500 font-medium">This is your public display name.</p>
                        </div>

                        <div className="grid w-full max-w-sm items-center gap-2">
                            <Label htmlFor="disabled-input">Disabled Input</Label>
                            <Input disabled type="email" id="disabled-input" placeholder="Cannot type here" className="bg-gray-50" />
                        </div>

                        <div className="grid w-full max-w-sm items-center gap-2">
                            <Label htmlFor="with-icon">Input with Icon</Label>
                            <div className="relative group">
                                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 group-focus-within:text-[#B91C1C] transition-colors" />
                                <Input className="pl-10 transition-all" placeholder="Search..." />
                            </div>
                        </div>
                    </div>

                    {/* Textarea & Special States */}
                    <div className="space-y-8">
                         <h4 className="font-serif font-bold text-lg text-gray-900 border-b border-gray-100 pb-3 mb-6 flex items-center gap-2">
                             <span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24]" /> Text Area & States
                         </h4>

                         <div className="grid w-full gap-2">
                            <Label htmlFor="message">Bio / Description</Label>
                            <Textarea placeholder="Type your message here." id="message" className="min-h-[120px]" />
                            <p className="text-[0.8rem] text-gray-500">Your message will be sent to the team.</p>
                        </div>

                         <div className="grid w-full max-w-sm items-center gap-2">
                            <Label htmlFor="error-input" className="text-red-600">Error State</Label>
                            <Input 
                                type="text" 
                                id="error-input" 
                                placeholder="Invalid entry" 
                                defaultValue="Invalid Value"
                                className="border-red-300 focus-visible:ring-red-200 text-red-900 bg-red-50/30" 
                            />
                             <p className="text-[0.8rem] text-red-600 font-medium flex items-center gap-1">
                                 <span className="inline-block w-1 h-1 rounded-full bg-red-600" /> Please enter a valid value.
                             </p>
                        </div>

                         <div className="grid w-full max-w-sm items-center gap-2">
                            <Label htmlFor="picture">Profile Picture</Label>
                            <Input id="picture" type="file" className="cursor-pointer bg-white text-gray-500 file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-gray-900 file:text-white hover:file:bg-[#B91C1C] transition-all file:transition-colors" />
                        </div>
                    </div>
                </div>

                {/* Login Form Example */}
                <div className="mt-16 pt-12 border-t border-gray-100">
                    <h4 className="font-serif font-bold text-gray-900 mb-8 text-center text-xl">Example Implementation: Login</h4>
                    <div className="max-w-md mx-auto p-8 border border-gray-200/60 rounded-2xl bg-white shadow-xl shadow-gray-200/40 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#B91C1C] via-[#FBBF24] to-[#B91C1C]" />
                        
                        <div className="space-y-6">
                            <div className="space-y-2 text-center">
                                <h1 className="text-3xl font-serif font-bold text-gray-900">Login</h1>
                                <p className="text-gray-500 text-sm">Enter your email below to login to your account</p>
                            </div>
                            <div className="space-y-5">
                                <div className="space-y-2">
                                    <Label htmlFor="login-email">Email</Label>
                                    <div className="relative group">
                                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400 group-focus-within:text-[#B91C1C] transition-colors" />
                                        <Input id="login-email" placeholder="m@example.com" required className="pl-10" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center">
                                        <Label htmlFor="login-password">Password</Label>
                                        <a href="#" className="ml-auto inline-block text-xs font-medium text-[#B91C1C] hover:underline">
                                            Forgot your password?
                                        </a>
                                    </div>
                                    <div className="relative group">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400 group-focus-within:text-[#B91C1C] transition-colors" />
                                        <Input id="login-password" type="password" required className="pl-10" />
                                    </div>
                                </div>
                                <Button className="w-full bg-gradient-to-r from-[#B91C1C] to-[#991b1b] hover:to-[#7f1d1d] shadow-lg shadow-red-900/20 transition-all duration-300 transform hover:-translate-y-0.5">Login</Button>
                                <Button variant="outline" className="w-full border-gray-200 hover:bg-gray-50 hover:text-gray-900">
                                    Login with Google
                                </Button>
                            </div>
                            <div className="mt-6 text-center text-sm text-gray-500">
                                Don&apos;t have an account?{" "}
                                <a href="#" className="font-bold text-[#B91C1C] hover:underline">
                                    Sign up
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </ComponentSection>
       </div>
    </div>
  );
}