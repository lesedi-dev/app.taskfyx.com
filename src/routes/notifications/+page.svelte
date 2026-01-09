<script lang="ts">
	/**
	 * Notifications Page Component
	 * 
	 * Features:
	 * - Filter notifications by type, read status, and workspace
	 * - Search functionality
	 * - Mark as read (individual and bulk)
	 * - Archive and delete actions
	 * - Bulk selection mode
	 * - Time-based grouping
	 * - Notification settings management
	 * 
	 * Follows Svelte 5 patterns with $state, $derived, and $bindable
	 * Uses SelectField component instead of Select.*
	 */
	import AppSidebar from "$lib/components/app-sidebar.svelte";
	import * as Breadcrumb from "$lib/components/ui/breadcrumb";
	import { Separator } from "$lib/components/ui/separator";
	import * as Sidebar from "$lib/components/ui/sidebar";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import * as Sheet from "$lib/components/ui/sheet";
	import { Label } from "$lib/components/ui/label";
	import { Switch } from "$lib/components/ui/switch";
	import { SelectField } from "$lib/components/ui/custom";
	import * as DropdownMenu from "$lib/components/ui/dropdown-menu";
	import { Badge } from "$lib/components/ui/badge";
	import CheckIcon from "@lucide/svelte/icons/check";
	import BellIcon from "@lucide/svelte/icons/bell";
	import MessageSquareIcon from "@lucide/svelte/icons/message-square";
	import UserPlusIcon from "@lucide/svelte/icons/user-plus";
	import AlertCircleIcon from "@lucide/svelte/icons/alert-circle";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import SearchIcon from "@lucide/svelte/icons/search";
	import FilterIcon from "@lucide/svelte/icons/filter";
	import ArchiveIcon from "@lucide/svelte/icons/archive";
	import TrashIcon from "@lucide/svelte/icons/trash";
	import MoreVerticalIcon from "@lucide/svelte/icons/more-vertical";
	import CheckSquareIcon from "@lucide/svelte/icons/check-square";
	import SquareIcon from "@lucide/svelte/icons/square";
	import InboxIcon from "@lucide/svelte/icons/inbox";

	interface Notification {
		id: number;
		type: "comment" | "assignment" | "deadline" | "mention" | "event";
		icon: typeof MessageSquareIcon;
		title: string;
		description: string;
		time: string;
		read: boolean;
		workspace: string;
		archived?: boolean;
	}

	interface NotificationSettings {
		emailNotifications: boolean;
		pushNotifications: boolean;
		mentionNotifications: boolean;
		assignmentNotifications: boolean;
		dueDateNotifications: boolean;
		commentNotifications: boolean;
		notificationSound: string;
		quietStartTime: string;
		quietEndTime: string;
	}

	let allNotifications: Notification[] = $state([
		{
			id: 1,
			type: "comment",
			icon: MessageSquareIcon,
			title: "New comment on 'Website Redesign'",
			description: "Sarah mentioned you: @john can you review the new mockups?",
			time: "5 minutes ago",
			read: false,
			workspace: "Product Development",
		},
		{
			id: 2,
			type: "assignment",
			icon: UserPlusIcon,
			title: "Assigned to new task",
			description: "You've been assigned to 'Fix login bug on mobile devices'",
			time: "1 hour ago",
			read: false,
			workspace: "Product Development",
		},
		{
			id: 3,
			type: "deadline",
			icon: AlertCircleIcon,
			title: "Task deadline approaching",
			description: "'Q4 Marketing Report' is due in 2 days",
			time: "3 hours ago",
			read: true,
			workspace: "Marketing Team",
		},
		{
			id: 4,
			type: "mention",
			icon: MessageSquareIcon,
			title: "Mike replied to your comment",
			description: "Great suggestion! Let's implement this in the next sprint.",
			time: "Yesterday",
			read: true,
			workspace: "Sales Pipeline",
		},
		{
			id: 5,
			type: "event",
			icon: CalendarIcon,
			title: "Team meeting reminder",
			description: "Weekly standup meeting starts in 30 minutes",
			time: "Yesterday",
			read: true,
			workspace: "Marketing Team",
		},
		{
			id: 6,
			type: "comment",
			icon: MessageSquareIcon,
			title: "Discussion on API Architecture",
			description: "Tom added a comment: Should we consider GraphQL for this?",
			time: "2 days ago",
			read: false,
			workspace: "Engineering",
		},
		{
			id: 7,
			type: "assignment",
			icon: UserPlusIcon,
			title: "New task in Sprint 14",
			description: "You've been assigned to 'Implement user authentication'",
			time: "3 days ago",
			read: true,
			workspace: "Engineering",
		},
		{
			id: 8,
			type: "deadline",
			icon: AlertCircleIcon,
			title: "Project milestone due",
			description: "'Phase 1 Completion' is due tomorrow",
			time: "3 days ago",
			read: false,
			workspace: "Product Development",
		},
	]);

	const filters = ["All", "Unread", "Comments", "Assignments", "Deadlines"];
	let activeFilter = $state("All");
	let searchQuery = $state("");
	let selectedWorkspace = $state("all");
	let settingsOpen = $state(false);
	let bulkSelectMode = $state(false);
	let selectedNotifications = $state(new Set<number>());

	// Settings state
	let emailNotifications = $state(true);
	let pushNotifications = $state(true);
	let mentionNotifications = $state(true);
	let assignmentNotifications = $state(true);
	let dueDateNotifications = $state(true);
	let commentNotifications = $state(true);
	let notificationSound = $state("default");
	let quietStartTime = $state("22:00");
	let quietEndTime = $state("08:00");

	// Get unique workspaces
	const workspaces = $derived(
		Array.from(new Set(allNotifications.map(n => n.workspace))).sort()
	);

	// Filter notifications
	const filteredNotifications = $derived(() => {
		let filtered = allNotifications.filter(n => !n.archived);

		// Apply search filter
		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(n => 
				n.title.toLowerCase().includes(query) || 
				n.description.toLowerCase().includes(query)
			);
		}

		// Apply workspace filter
		if (selectedWorkspace !== "all") {
			filtered = filtered.filter(n => n.workspace === selectedWorkspace);
		}

		// Apply type filter
		switch (activeFilter) {
			case "Unread":
				return filtered.filter(n => !n.read);
			case "Comments":
				return filtered.filter(n => n.type === "comment" || n.type === "mention");
			case "Assignments":
				return filtered.filter(n => n.type === "assignment");
			case "Deadlines":
				return filtered.filter(n => n.type === "deadline");
			default:
				return filtered;
		}
	});

	const notifications = $derived(filteredNotifications());
	const unreadCount = $derived(allNotifications.filter(n => !n.read && !n.archived).length);

	// Group notifications by time
	const groupedNotifications = $derived(() => {
		const groups: Record<string, Notification[]> = {
			"Today": [],
			"Yesterday": [],
			"This Week": [],
			"This Month": [],
			"Older": []
		};

		const now = new Date();
		const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
		const yesterday = new Date(today);
		yesterday.setDate(yesterday.getDate() - 1);
		const weekAgo = new Date(today);
		weekAgo.setDate(weekAgo.getDate() - 7);
		const monthAgo = new Date(today);
		monthAgo.setMonth(monthAgo.getMonth() - 1);

		notifications.forEach(notification => {
			// Parse relative time strings for grouping
			const time = notification.time.toLowerCase();
			if (time.includes("minute") || time.includes("hour")) {
				groups["Today"].push(notification);
			} else if (time === "yesterday") {
				groups["Yesterday"].push(notification);
			} else if (time.includes("day") && parseInt(time) <= 7) {
				groups["This Week"].push(notification);
			} else if (time.includes("day") && parseInt(time) <= 30) {
				groups["This Month"].push(notification);
			} else {
				groups["Older"].push(notification);
			}
		});

		// Remove empty groups
		return Object.entries(groups).filter(([_, items]) => items.length > 0);
	});

	function markAsRead(id: number) {
		const index = allNotifications.findIndex(n => n.id === id);
		if (index !== -1) {
			allNotifications[index] = { ...allNotifications[index], read: true };
		}
	}

	function markAllAsRead() {
		allNotifications = allNotifications.map(n => ({ ...n, read: true }));
	}

	function archiveNotification(id: number) {
		const index = allNotifications.findIndex(n => n.id === id);
		if (index !== -1) {
			allNotifications[index] = { ...allNotifications[index], archived: true };
		}
	}

	function deleteNotification(id: number) {
		if (confirm("Are you sure you want to delete this notification?")) {
			allNotifications = allNotifications.filter(n => n.id !== id);
		}
	}

	function toggleSelectNotification(id: number) {
		if (selectedNotifications.has(id)) {
			selectedNotifications.delete(id);
		} else {
			selectedNotifications.add(id);
		}
		selectedNotifications = new Set(selectedNotifications);
	}

	function selectAllNotifications() {
		if (selectedNotifications.size === notifications.length) {
			selectedNotifications.clear();
		} else {
			notifications.forEach(n => selectedNotifications.add(n.id));
		}
		selectedNotifications = new Set(selectedNotifications);
	}

	function bulkArchive() {
		allNotifications = allNotifications.map(n => 
			selectedNotifications.has(n.id) ? { ...n, archived: true } : n
		);
		selectedNotifications.clear();
		bulkSelectMode = false;
	}

	function bulkDelete() {
		if (confirm(`Are you sure you want to delete ${selectedNotifications.size} notifications?`)) {
			allNotifications = allNotifications.filter(n => !selectedNotifications.has(n.id));
			selectedNotifications.clear();
			bulkSelectMode = false;
		}
	}

	function saveSettings() {
		// In a real app, this would save to backend/localStorage
		console.log('Settings saved:', {
			emailNotifications,
			pushNotifications,
			mentionNotifications,
			assignmentNotifications,
			dueDateNotifications,
			commentNotifications,
			notificationSound,
			quietStartTime,
			quietEndTime
		});
		settingsOpen = false;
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
							<Breadcrumb.Page>Notifications</Breadcrumb.Page>
						</Breadcrumb.Item>
					</Breadcrumb.List>
				</Breadcrumb.Root>
			</div>
		</header>
		<div class="border-b bg-background px-6 py-4">
			<div class="max-w-7xl mx-auto flex items-center justify-between">
				<div>
					<h1 class="text-2xl font-semibold">Notifications</h1>
					<p class="text-sm text-muted-foreground mt-1">Stay updated with your team's activities</p>
				</div>
				<div class="flex gap-2">
					{#if bulkSelectMode}
						<Button variant="outline" class="shadow-sm" onclick={selectAllNotifications}>
							{#if selectedNotifications.size === notifications.length}
								<CheckSquareIcon class="mr-2 h-4 w-4" />
								Deselect All
							{:else}
								<SquareIcon class="mr-2 h-4 w-4" />
								Select All
							{/if}
						</Button>
						<Button variant="outline" class="shadow-sm" onclick={bulkArchive} disabled={selectedNotifications.size === 0}>
							<ArchiveIcon class="mr-2 h-4 w-4" />
							Archive ({selectedNotifications.size})
						</Button>
						<Button variant="outline" class="shadow-sm text-destructive" onclick={bulkDelete} disabled={selectedNotifications.size === 0}>
							<TrashIcon class="mr-2 h-4 w-4" />
							Delete ({selectedNotifications.size})
						</Button>
						<Button variant="ghost" onclick={() => { bulkSelectMode = false; selectedNotifications.clear(); }}>
							Cancel
						</Button>
					{:else}
						<Button variant="outline" class="shadow-sm" onclick={markAllAsRead} disabled={unreadCount === 0}>
							<CheckIcon class="mr-2 h-4 w-4" />
							Mark all as read
						</Button>
						<Button variant="outline" size="icon" onclick={() => bulkSelectMode = true}>
							<CheckSquareIcon class="h-4 w-4" />
						</Button>
						<Button variant="ghost" size="icon" onclick={() => settingsOpen = true}>
							<SettingsIcon class="h-4 w-4" />
						</Button>
					{/if}
				</div>
			</div>
		</div>
		<div class="flex-1 overflow-y-auto bg-muted/30">
			<div class="p-6">
				<div class="max-w-7xl mx-auto w-full space-y-6">
					<!-- Filter Buttons -->
					<div class="flex gap-2 flex-wrap">
						{#each filters as filter}
							<Button
								variant={activeFilter === filter ? "default" : "ghost"}
								size="sm"
								class="h-auto py-1.5 px-3"
								onclick={() => (activeFilter = filter)}
							>
								{filter}
								{#if filter === "Unread"}
									<Badge variant="destructive" class="ml-2 h-5 px-1.5">{unreadCount}</Badge>
								{/if}
							</Button>
						{/each}
					</div>

					<!-- Notifications List -->
					{#if notifications.length === 0}
						<div class="rounded-lg bg-background p-12 text-center">
							<InboxIcon class="mx-auto h-12 w-12 text-muted-foreground" />
							<h3 class="mt-4 text-lg font-medium">No notifications</h3>
							<p class="mt-2 text-sm text-muted-foreground">
								{#if searchQuery || selectedWorkspace !== "all" || activeFilter !== "All"}
									No notifications match your current filters.
								{:else}
									You're all caught up! Check back later for new updates.
								{/if}
							</p>
						</div>
					{:else}
						<div class="space-y-6">
							{#each groupedNotifications() as [groupName, groupNotifications]}
								<div>
									<h3 class="text-sm font-medium text-muted-foreground mb-3">{groupName}</h3>
									<div class="space-y-3">
										{#each groupNotifications as notification (notification.id)}
											<div
												class="rounded-lg bg-background p-4 shadow-sm hover:shadow-md transition-all duration-200 {!notification.read
													? 'border-l-4 border-l-blue-500'
													: ''}"
												role="button"
												tabindex="0"
												onclick={() => !bulkSelectMode && markAsRead(notification.id)}
												onkeydown={(e) => e.key === 'Enter' && !bulkSelectMode && markAsRead(notification.id)}
											>
												<div class="flex gap-4">
													{#if bulkSelectMode}
														<button
															class="flex-shrink-0"
															onclick={(e) => {
																e.stopPropagation();
																toggleSelectNotification(notification.id);
															}}
														>
															{#if selectedNotifications.has(notification.id)}
																<CheckSquareIcon class="h-5 w-5 text-primary" />
															{:else}
																<SquareIcon class="h-5 w-5 text-muted-foreground" />
															{/if}
														</button>
													{/if}
													<div
														class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full {!notification.read
															? 'bg-blue-100'
															: 'bg-muted'}"
													>
														<notification.icon class="h-5 w-5 {!notification.read ? 'text-blue-600' : 'text-muted-foreground'}" />
													</div>
													<div class="flex-1 min-w-0">
														<div class="flex items-start justify-between gap-2">
															<div class="flex-1 min-w-0">
																<h3 class="font-medium text-sm flex items-center gap-2">
																	<span class="truncate">{notification.title}</span>
																	{#if !notification.read}
																		<span class="inline-block h-2 w-2 rounded-full bg-blue-500 flex-shrink-0"></span>
																	{/if}
																</h3>
																<p class="mt-1 text-sm text-muted-foreground line-clamp-2">{notification.description}</p>
																<div class="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
																	<span>{notification.time}</span>
																	<span>•</span>
																	<span>{notification.workspace}</span>
																</div>
															</div>
															<DropdownMenu.Root>
																<DropdownMenu.Trigger 
																	class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium h-8 w-8 transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" 
																	onclick={(e) => e.stopPropagation()}
																>
																	<MoreVerticalIcon class="h-4 w-4" />
																</DropdownMenu.Trigger>
																<DropdownMenu.Content align="end">
																	{#if !notification.read}
																		<DropdownMenu.Item onclick={() => markAsRead(notification.id)}>
																			<CheckIcon class="mr-2 h-4 w-4" />
																			Mark as read
																		</DropdownMenu.Item>
																	{/if}
																	<DropdownMenu.Item onclick={() => archiveNotification(notification.id)}>
																		<ArchiveIcon class="mr-2 h-4 w-4" />
																		Archive
																	</DropdownMenu.Item>
																	<DropdownMenu.Separator />
																	<DropdownMenu.Item 
																		onclick={() => deleteNotification(notification.id)}
																		class="text-destructive focus:text-destructive"
																	>
																		<TrashIcon class="mr-2 h-4 w-4" />
																		Delete
																	</DropdownMenu.Item>
																</DropdownMenu.Content>
															</DropdownMenu.Root>
														</div>
													</div>
												</div>
											</div>
										{/each}
									</div>
								</div>
							{/each}
						</div>
					{/if}
				</div>
			</div>
		</div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>

<!-- Settings Sheet -->
<Sheet.Root bind:open={settingsOpen}>
	<Sheet.Content>
		<Sheet.Header>
			<Sheet.Title>Notification Settings</Sheet.Title>
			<Sheet.Description>
				Manage how you receive notifications from TaskFyx
			</Sheet.Description>
		</Sheet.Header>
		<div class="mt-6 space-y-6">
			<!-- General Settings -->
			<div>
				<h3 class="text-sm font-medium mb-4">General Notifications</h3>
				<div class="space-y-4">
					<div class="flex items-center justify-between">
						<div class="space-y-0.5">
							<Label for="email-notifications">Email Notifications</Label>
							<p class="text-sm text-muted-foreground">Receive notifications via email</p>
						</div>
						<Switch id="email-notifications" bind:checked={emailNotifications} />
					</div>
					<div class="flex items-center justify-between">
						<div class="space-y-0.5">
							<Label for="push-notifications">Push Notifications</Label>
							<p class="text-sm text-muted-foreground">Receive browser push notifications</p>
						</div>
						<Switch id="push-notifications" bind:checked={pushNotifications} />
					</div>
				</div>
			</div>

			<Separator />

			<!-- Notification Types -->
			<div>
				<h3 class="text-sm font-medium mb-4">Notification Types</h3>
				<div class="space-y-4">
					<div class="flex items-center justify-between">
						<div class="space-y-0.5">
							<Label for="mention-notifications">Mentions</Label>
							<p class="text-sm text-muted-foreground">When someone mentions you in a comment</p>
						</div>
						<Switch id="mention-notifications" bind:checked={mentionNotifications} />
					</div>
					<div class="flex items-center justify-between">
						<div class="space-y-0.5">
							<Label for="assignment-notifications">Assignments</Label>
							<p class="text-sm text-muted-foreground">When you're assigned to a task</p>
						</div>
						<Switch id="assignment-notifications" bind:checked={assignmentNotifications} />
					</div>
					<div class="flex items-center justify-between">
						<div class="space-y-0.5">
							<Label for="due-date-notifications">Due Dates</Label>
							<p class="text-sm text-muted-foreground">Reminders for upcoming due dates</p>
						</div>
						<Switch id="due-date-notifications" bind:checked={dueDateNotifications} />
					</div>
					<div class="flex items-center justify-between">
						<div class="space-y-0.5">
							<Label for="comment-notifications">Comments</Label>
							<p class="text-sm text-muted-foreground">New comments on tasks you follow</p>
						</div>
						<Switch id="comment-notifications" bind:checked={commentNotifications} />
					</div>
				</div>
			</div>

			<Separator />

			<!-- Quiet Hours -->
			<div>
				<h3 class="text-sm font-medium mb-4">Quiet Hours</h3>
				<p class="text-sm text-muted-foreground mb-4">
					Pause notifications during specific hours
				</p>
				<div class="grid grid-cols-2 gap-4">
					<div>
						<Label for="quiet-start">Start Time</Label>
						<Input type="time" id="quiet-start" bind:value={quietStartTime} />
					</div>
					<div>
						<Label for="quiet-end">End Time</Label>
						<Input type="time" id="quiet-end" bind:value={quietEndTime} />
					</div>
				</div>
			</div>

			<Separator />

			<!-- Notification Sound -->
			<div>
				<h3 class="text-sm font-medium mb-4">Notification Sound</h3>
				<SelectField
					items={[
						{ value: "default", label: "Default" },
						{ value: "chime", label: "Chime" },
						{ value: "bell", label: "Bell" },
						{ value: "pop", label: "Pop" },
						{ value: "none", label: "None (Silent)" }
					]}
					bind:value={notificationSound}
					placeholder="Select a sound"
				/>
			</div>
		</div>
		<Sheet.Footer class="mt-6">
			<Button variant="outline" onclick={() => settingsOpen = false}>Cancel</Button>
			<Button onclick={saveSettings}>Save Settings</Button>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>