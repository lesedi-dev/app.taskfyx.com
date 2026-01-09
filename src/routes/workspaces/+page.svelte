<script lang="ts">
	import AppSidebar from "$lib/components/app-sidebar.svelte";
	import * as Breadcrumb from "$lib/components/ui/breadcrumb";
	import { Separator } from "$lib/components/ui/separator";
	import * as Sidebar from "$lib/components/ui/sidebar";
	import { Button } from "$lib/components/ui/button";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import UsersIcon from "@lucide/svelte/icons/users";
	import FolderIcon from "@lucide/svelte/icons/folder";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import CreateWorkspaceDrawer from "$lib/components/drawers/CreateWorkspaceDrawer.svelte";
	import { goto } from "$app/navigation";

	const workspaces = [
		{
			id: 1,
			name: "Marketing Team",
			description: "Campaigns, content calendar, and brand assets",
			members: 12,
			projects: 8,
			lastActivity: "2 hours ago",
			role: "Admin",
			color: "bg-blue-500",
		},
		{
			id: 2,
			name: "Product Development",
			description: "Feature roadmap, bug tracking, and releases",
			members: 24,
			projects: 15,
			lastActivity: "30 minutes ago",
			role: "Owner",
			color: "bg-purple-500",
		},
		{
			id: 3,
			name: "Sales Pipeline",
			description: "Lead tracking, deals, and client management",
			members: 8,
			projects: 6,
			lastActivity: "1 day ago",
			role: "Member",
			color: "bg-green-500",
		},
		{
			id: 4,
			name: "Personal Tasks",
			description: "My personal todo list and notes",
			members: 1,
			projects: 3,
			lastActivity: "Just now",
			role: "Owner",
			color: "bg-yellow-500",
		},
	];

	// Drawer state
	let createWorkspaceDrawerOpen = $state(false);

	// Handler for creating workspace
	function handleCreateWorkspace(workspaceData: any) {
		console.log('Creating workspace:', workspaceData);
		// In a real app, this would make an API call to create the workspace
		// For now, just log it
		alert(`Workspace "${workspaceData.name}" would be created!`);
	}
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
							<Breadcrumb.Page>Workspaces</Breadcrumb.Page>
						</Breadcrumb.Item>
					</Breadcrumb.List>
				</Breadcrumb.Root>
			</div>
		</header>
		<div class="border-b bg-background px-6 py-4">
			<div class="max-w-7xl mx-auto flex items-center justify-between">
				<div>
					<h1 class="text-2xl font-semibold">Workspaces</h1>
					<p class="text-sm text-muted-foreground mt-1">Manage and organize your team workspaces</p>
				</div>
				<Button class="shadow-sm" onclick={() => createWorkspaceDrawerOpen = true}>
					<PlusIcon class="mr-2 h-4 w-4" />
					Create Workspace
				</Button>
			</div>
		</div>
		<div class="flex-1 overflow-y-auto bg-muted/30">
			<div class="p-6">
				<div class="max-w-7xl mx-auto w-full space-y-6">

			<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
				{#each workspaces as workspace}
					<div class="rounded-lg border-0 bg-background shadow-sm hover:shadow-md transition-shadow">
						<div class="p-6">
							<div class="flex items-start justify-between mb-3">
								<div class="flex items-center gap-3">
									<div class={`h-10 w-10 rounded-lg ${workspace.color}`}></div>
									<div>
										<h3 class="font-semibold">{workspace.name}</h3>
										<span class="text-xs text-muted-foreground">{workspace.role}</span>
									</div>
								</div>
							</div>
							<p class="text-sm text-muted-foreground">{workspace.description}</p>
							<div class="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
								<div class="flex items-center gap-1">
									<UsersIcon class="h-4 w-4" />
									<span>{workspace.members}</span>
								</div>
								<div class="flex items-center gap-1">
									<FolderIcon class="h-4 w-4" />
									<span>{workspace.projects}</span>
								</div>
								<div class="flex items-center gap-1">
									<CalendarIcon class="h-4 w-4" />
									<span>{workspace.lastActivity}</span>
								</div>
							</div>
							<div class="mt-4">
								<Button variant="outline" class="w-full" onclick={() => goto(`/workspaces/${workspace.id}`)}>
									Open
								</Button>
							</div>
						</div>
					</div>
				{/each}
			</div>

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

