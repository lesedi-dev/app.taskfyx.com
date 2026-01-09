<script lang="ts">
	import AppSidebar from "$lib/components/app-sidebar.svelte";
	import * as Breadcrumb from "$lib/components/ui/breadcrumb";
	import { Separator } from "$lib/components/ui/separator";
	import * as Sidebar from "$lib/components/ui/sidebar";
	import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "$lib/components/ui/card";
	import { Button } from "$lib/components/ui/button";
	import ListTodoIcon from "@lucide/svelte/icons/list-todo";
	import CheckCircle2Icon from "@lucide/svelte/icons/check-circle-2";
	import FoldersIcon from "@lucide/svelte/icons/folders";
	import AlertCircleIcon from "@lucide/svelte/icons/alert-circle";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import BriefcaseIcon from "@lucide/svelte/icons/briefcase";
	import UserIcon from "@lucide/svelte/icons/user";
	import CreateWorkspaceDrawer from "$lib/components/drawers/CreateWorkspaceDrawer.svelte";
	import { goto } from "$app/navigation";

	// Drawer state
	let createWorkspaceDrawerOpen = $state(false);

	// Handler for creating workspace
	function handleCreateWorkspace(workspaceData: any) {
		console.log('Creating workspace:', workspaceData);
		// In a real app, this would make an API call to create the workspace
		alert(`Workspace "${workspaceData.name}" would be created!`);
	}

	const stats = [
		{
			title: "Total Active Cards",
			value: "4",
			icon: ListTodoIcon,
			color: "text-blue-600",
			bgColor: "bg-blue-50",
		},
		{
			title: "Completed This Week",
			value: "0",
			icon: CheckCircle2Icon,
			color: "text-green-600",
			bgColor: "bg-green-50",
		},
		{
			title: "Overdue Tasks",
			value: "3",
			icon: AlertCircleIcon,
			color: "text-red-600",
			bgColor: "bg-red-50",
		},
		{
			title: "Active Workspaces",
			value: "1",
			icon: FoldersIcon,
			color: "text-purple-600",
			bgColor: "bg-purple-50",
		},
	];

</script>

<Sidebar.Provider>
	<AppSidebar />
	<Sidebar.Inset>
		<div class="flex flex-col h-full"> 
		<header
			class="bg-background border-b flex h-14 shrink-0 items-center gap-2"
		>
			<div class="flex items-center gap-2 px-4">
				<Sidebar.Trigger class="-ml-1" />
				<Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
				<Breadcrumb.Root>
					<Breadcrumb.List>
						<Breadcrumb.Item>
							<Breadcrumb.Page>Dashboard</Breadcrumb.Page>
						</Breadcrumb.Item>
					</Breadcrumb.List>
				</Breadcrumb.Root>
			</div>
		</header>
		<div class="flex-1 overflow-y-auto bg-muted/30">
			<div class="p-6">
				<div class="max-w-7xl mx-auto w-full space-y-6">
			<!-- Welcome Header -->
			<div>
				<h1 class="text-2xl font-semibold">Welcome back, lesedi@taskfyx.com!</h1>
				<p class="text-sm text-muted-foreground mt-1">Here's what's happening across your workspaces</p>
			</div>

			<!-- Stats Cards -->
			<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
				{#each stats as stat}
					<Card class="border-0 shadow-sm">
						<CardContent class="p-6">
							<div class="flex items-start justify-between">
								<div class="space-y-2">
									<p class="text-sm text-muted-foreground">{stat.title}</p>
									<p class="text-3xl font-semibold">{stat.value}</p>
								</div>
								<div class={`rounded-lg p-2.5 ${stat.bgColor}`}>
									<stat.icon class={`h-5 w-5 ${stat.color}`} />
								</div>
							</div>
						</CardContent>
					</Card>
				{/each}
			</div>

			<!-- Main Content Grid -->
			<div class="grid gap-6 grid-cols-1 lg:grid-cols-5">
				<!-- Left Column -->
				<div class="lg:col-span-3 space-y-6">
					<!-- My Assigned Cards -->
					<Card class="border-0 shadow-sm">
						<CardHeader class="pb-4">
							<CardTitle class="text-base font-semibold">My Assigned Cards</CardTitle>
						</CardHeader>
						<CardContent class="pt-0">
							<div class="divide-y">
								<button 
									class="w-full flex items-center justify-between px-3 py-3 hover:bg-muted/50 transition-colors cursor-pointer text-left"
									onclick={() => goto('/workspaces/1?cardId=2')}
								>
									<div>
										<p class="text-sm font-medium">Create Social Media Accounts</p>
										<p class="text-xs text-muted-foreground">Build Taskfy X</p>
									</div>
									<span class="text-xs text-muted-foreground">Jul 02</span>
								</button>
								<button 
									class="w-full flex items-center justify-between px-3 py-3 hover:bg-muted/50 transition-colors cursor-pointer text-left"
									onclick={() => goto('/workspaces/1?cardId=3')}
								>
									<div>
										<p class="text-sm font-medium">Create Website Content</p>
										<p class="text-xs text-muted-foreground">Build Taskfy X</p>
									</div>
									<span class="text-xs text-muted-foreground">Jul 02</span>
								</button>
								<button 
									class="w-full flex items-center justify-between px-3 py-3 hover:bg-muted/50 transition-colors cursor-pointer text-left"
									onclick={() => goto('/workspaces/1?cardId=1')}
								>
									<div>
										<p class="text-sm font-medium">Test</p>
										<p class="text-xs text-muted-foreground">Build Taskfy X</p>
									</div>
									<span class="text-xs text-muted-foreground">Jul 08</span>
								</button>
								<button 
									class="w-full flex items-center justify-between px-3 py-3 hover:bg-muted/50 transition-colors cursor-pointer text-left"
									onclick={() => goto('/workspaces/1?cardId=4')}
								>
									<div>
										<p class="text-sm font-medium">Launch taskfyx.com</p>
										<p class="text-xs text-muted-foreground">Build Taskfy X</p>
									</div>
									<span class="text-xs text-muted-foreground">Jul 08</span>
								</button>
							</div>
						</CardContent>
					</Card>

					<!-- Overdue Tasks -->
					<Card class="border-l-4 border-l-red-500 shadow-sm">
						<CardHeader class="pb-4">
							<CardTitle class="text-base font-semibold">Overdue Tasks</CardTitle>
						</CardHeader>
						<CardContent class="pt-0">
							<div class="divide-y">
								<button 
									class="w-full flex items-start justify-between py-3 hover:bg-muted/50 transition-colors cursor-pointer text-left"
									onclick={() => goto('/workspaces/1?cardId=1')}
								>
									<div>
										<p class="text-sm font-medium">Test</p>
										<p class="text-xs text-muted-foreground">Build Taskfy X • Was due Jul 8</p>
									</div>
									<span class="text-xs text-red-500 font-medium whitespace-nowrap">19 days overdue</span>
								</button>
								<button 
									class="w-full flex items-start justify-between py-3 hover:bg-muted/50 transition-colors cursor-pointer text-left"
									onclick={() => goto('/workspaces/1?cardId=2')}
								>
									<div>
										<p class="text-sm font-medium">Create Social Media Accounts</p>
										<p class="text-xs text-muted-foreground">Build Taskfy X • Was due Jul 2</p>
									</div>
									<span class="text-xs text-red-500 font-medium whitespace-nowrap">25 days overdue</span>
								</button>
								<button 
									class="w-full flex items-start justify-between py-3 hover:bg-muted/50 transition-colors cursor-pointer text-left"
									onclick={() => goto('/workspaces/1?cardId=3')}
								>
									<div>
										<p class="text-sm font-medium">Create Website Content</p>
										<p class="text-xs text-muted-foreground">Build Taskfy X • Was due Jul 2</p>
									</div>
									<span class="text-xs text-red-500 font-medium whitespace-nowrap">25 days overdue</span>
								</button>
							</div>
						</CardContent>
					</Card>

					<!-- Upcoming Due Dates -->
					<Card class="border-0 shadow-sm">
						<CardHeader class="pb-4">
							<CardTitle class="text-base font-semibold">Upcoming Due Dates</CardTitle>
						</CardHeader>
						<CardContent>
							<div class="flex items-center justify-center py-12">
								<p class="text-sm text-muted-foreground">No upcoming due dates</p>
							</div>
						</CardContent>
					</Card>
				</div>

				<!-- Right Column -->
				<div class="lg:col-span-2 space-y-6">
					<!-- Your Workspaces -->
					<Card class="border-0 shadow-sm">
						<CardHeader class="pb-4">
							<div class="flex items-center justify-between">
								<CardTitle class="text-base font-semibold">Your Workspaces</CardTitle>
								<a href="/workspaces" class="text-sm text-blue-600 hover:text-blue-700 hover:underline">View all</a>
							</div>
						</CardHeader>
						<CardContent class="space-y-3">
							<button 
								class="w-full flex items-center justify-between p-3 rounded-md bg-muted/40 cursor-pointer hover:bg-muted/60 transition-colors text-left"
								onclick={() => goto('/workspaces/1')}
							>
								<div>
									<p class="text-sm font-medium">Build Taskfy X</p>
									<p class="text-xs text-muted-foreground">4 active cards</p>
								</div>
								<ChevronRightIcon class="h-4 w-4 text-muted-foreground" />
							</button>
							<Button 
								variant="outline" 
								class="w-full justify-center border-dashed border-2 px-4 py-3 h-auto shadow-none"
								onclick={() => createWorkspaceDrawerOpen = true}
							>
								<PlusIcon class="h-4 w-4" />
								Create New Workspace
							</Button>
						</CardContent>
					</Card>

					<!-- Quick Actions -->
					<Card class="border-0 shadow-sm">
						<CardHeader class="pb-4">
							<CardTitle class="text-base font-semibold">Quick Actions</CardTitle>
						</CardHeader>
						<CardContent>
							<div class="space-y-2">
								<Button 
									variant="outline" 
									class="w-full justify-start p-3 h-auto"
									onclick={() => goto('/workspaces')}
								>
									<BriefcaseIcon class="mr-2 h-4 w-4" />
									Manage Workspaces
								</Button>
								<Button 
									variant="outline" 
									class="w-full justify-start p-3 h-auto"
									onclick={() => goto('/account')}
								>
									<UserIcon class="mr-2 h-4 w-4" />
									My Profile
								</Button>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>

			<!-- Card Activity Trends -->
			<Card class="border-0 shadow-sm">
				<CardHeader class="pb-4">
					<CardTitle class="text-base font-semibold">Card Activity Trends</CardTitle>
				</CardHeader>
				<CardContent>
					<div class="h-64 bg-muted/20 rounded-lg flex flex-col items-center justify-center">
						<div class="text-center space-y-2">
							<p class="text-sm text-muted-foreground">No completed cards in the last 30 days</p>
							<p class="text-sm text-muted-foreground">Complete tasks to see completion trends!</p>
						</div>
					</div>
				</CardContent>
			</Card>
				</div>
			</div>
		</div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>

<!-- Create Workspace Drawer -->
<CreateWorkspaceDrawer
	bind:open={createWorkspaceDrawerOpen}
	onOpenChange={(open) => createWorkspaceDrawerOpen = open}
	onCreate={handleCreateWorkspace}
/>