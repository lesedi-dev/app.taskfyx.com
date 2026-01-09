<script lang="ts">
	import AppSidebar from "$lib/components/app-sidebar.svelte";
	import * as Breadcrumb from "$lib/components/ui/breadcrumb";
	import { Separator } from "$lib/components/ui/separator";
	import * as Sidebar from "$lib/components/ui/sidebar";
	import { Button } from "$lib/components/ui/button";
	import { SelectField, SearchInput, AvatarGroup, IconButton } from "$lib/components/ui/custom";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import LayoutGridIcon from "@lucide/svelte/icons/layout-grid";
	import TableIcon from "@lucide/svelte/icons/table";
	import ListIcon from "@lucide/svelte/icons/list";
	import PlugIcon from "@lucide/svelte/icons/plug";
	import WorkflowIcon from "@lucide/svelte/icons/workflow";
	import DownloadIcon from "@lucide/svelte/icons/download";
	import Share2Icon from "@lucide/svelte/icons/share-2";
	import BoardView from "./components/BoardView.svelte";
	import TableView from "./components/TableView.svelte";
	import ListView from "./components/ListView.svelte";
	import { generateTestLists, generateTestCards } from "$lib/test-data-generator";
	import AddListDrawer from "./components/drawers/AddListDrawer.svelte";
	import ExportDataDrawer from "./components/drawers/ExportDataDrawer.svelte";
	import ShareWorkspaceDrawer from "./components/drawers/ShareWorkspaceDrawer.svelte";
	import AutomationsDrawer from "./components/drawers/AutomationsDrawer.svelte";
	import IntegrationsDrawer from "./components/drawers/IntegrationsDrawer.svelte";
	import ViewCardDrawer from "./components/drawers/ViewCardDrawer.svelte";
	import AddCardDrawer from "./components/drawers/AddCardDrawer.svelte";
	import ViewSelectorDrawer from "./components/drawers/ViewSelectorDrawer.svelte";

	// View state
	let currentView: 'board' | 'table' | 'list' = $state('board');
	let groupBy: 'lists' | 'members' | 'dueDate' | 'tags' = $state('lists');
	let searchQuery: string = $state('');

	// Drawer states
	let addListDrawerOpen = $state(false);
	let exportDataDrawerOpen = $state(false);
	let shareWorkspaceDrawerOpen = $state(false);
	let automationsDrawerOpen = $state(false);
	let integrationsDrawerOpen = $state(false);
	let viewCardDrawerOpen = $state(false);
	let addCardDrawerOpen = $state(false);
	let viewSelectorDrawerOpen = $state(false);
	let selectedCard = $state<any>(null);
	let selectedListId = $state<string | undefined>(undefined);

	// Mock data
	const workspace = {
		id: 1,
		name: "Marketing Team",
		description: "Campaigns, content calendar, and brand assets",
	};

	// Mock current user
	const currentUserId = '1';

	// Mock automations
	const automations = [
		{
			id: '1',
			name: 'Auto-assign to John',
			description: 'Assign John to cards tagged with "Development"',
			trigger: { type: 'tag_added' as const },
			actions: [{ type: 'assign_member' as const }],
			enabled: true,
			lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
			runCount: 15
		},
		{
			id: '2',
			name: 'Move to Done',
			description: 'Move cards to Done when all todos are completed',
			trigger: { type: 'card_moved' as const },
			actions: [{ type: 'move_card' as const }],
			enabled: false,
			lastRun: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
			runCount: 8
		}
	];

	// Mock connected integrations
	const connectedIntegrations = [
		{
			id: '1',
			integrationId: 'slack',
			status: 'connected' as const,
			connectedAt: '2024-01-15',
			lastSync: new Date(Date.now() - 30 * 60 * 1000).toISOString()
		},
		{
			id: '2',
			integrationId: 'github',
			status: 'connected' as const,
			connectedAt: '2024-02-01'
		}
	];

	const baseLists = [
		{ id: 'todo', name: 'To-do', color: 'bg-orange-500', position: 0 },
		{ id: 'progress', name: 'In Progress', color: 'bg-purple-500', position: 1 },
		{ id: 'done', name: 'Done', color: 'bg-green-500', position: 2 },
	];

	const members = [
		{ id: '1', name: 'John Doe', avatar: '/avatars/shadcn.jpg', email: 'john@taskfyx.com' },
		{ id: '2', name: 'Jane Smith', avatar: undefined, email: 'jane@taskfyx.com' },
		{ id: '3', name: 'Bob Johnson', avatar: undefined, email: 'bob@taskfyx.com' },
		{ id: '4', name: 'Sarah Wilson', avatar: undefined, email: 'sarah@taskfyx.com' },
		{ id: '5', name: 'Mike Chen', avatar: undefined, email: 'mike@taskfyx.com' },
		{ id: '6', name: 'Emily Davis', avatar: undefined, email: 'emily@taskfyx.com' },
		{ id: '7', name: 'Tom Anderson', avatar: undefined, email: 'tom@taskfyx.com' },
		{ id: '8', name: 'Lisa Garcia', avatar: undefined, email: 'lisa@taskfyx.com' },
	];

	// Mock workspace members with roles - must be after members definition
	const workspaceMembers = [
		{ ...members[0], role: 'owner' as const, joinedAt: '2024-01-01' },
		{ ...members[1], role: 'admin' as const, joinedAt: '2024-01-15' },
		{ ...members[2], role: 'guest' as const, joinedAt: '2024-02-01' },
		{ ...members[3], role: 'guest' as const, joinedAt: '2024-02-15' },
	];

	const tags = [
		{ id: '1', name: 'Design', color: 'bg-blue-500' },
		{ id: '2', name: 'Development', color: 'bg-green-500' },
		{ id: '3', name: 'Marketing', color: 'bg-purple-500' },
		{ id: '4', name: 'Urgent', color: 'bg-red-500' },
		{ id: '5', name: 'Bug', color: 'bg-orange-500' },
		{ id: '6', name: 'Feature', color: 'bg-cyan-500' },
		{ id: '7', name: 'Documentation', color: 'bg-indigo-500' },
		{ id: '8', name: 'Testing', color: 'bg-pink-500' },
	];

	const baseCards = [
		{
			id: '1',
			title: 'Test',
			description: 'Test task description',
			listId: 'todo',
			position: 0,
			members: ['1'],
			tags: ['4'],
			dueDate: new Date(Date.now() + 17 * 24 * 60 * 60 * 1000).toISOString(),
			attachments: 0,
			comments: 1,
			progress: 50,
			createdAt: new Date(Date.now() - 17 * 24 * 60 * 60 * 1000).toISOString(),
		},
		{
			id: '2',
			title: 'Create Social Media Accounts',
			description: 'Set up accounts on all major platforms',
			listId: 'todo',
			position: 1,
			members: ['2'],
			tags: ['3'],
			dueDate: new Date(Date.now() + 23 * 24 * 60 * 60 * 1000).toISOString(),
			attachments: 0,
			comments: 0,
			progress: 0,
			createdAt: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000).toISOString(),
		},
		{
			id: '3',
			title: 'Create Website Content',
			description: 'Write copy for all main pages',
			listId: 'progress',
			position: 0,
			members: ['1', '3'],
			tags: ['1', '3'],
			dueDate: new Date(Date.now() + 23 * 24 * 60 * 60 * 1000).toISOString(),
			attachments: 0,
			comments: 0,
			progress: 0,
			createdAt: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000).toISOString(),
		},
		{
			id: '4',
			title: 'Launch taskfyx.com',
			description: 'Deploy the website to production',
			listId: 'done',
			position: 0,
			members: ['1'],
			tags: ['2'],
			dueDate: null,
			attachments: 0,
			comments: 0,
			progress: 100,
			createdAt: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000).toISOString(),
		},
		{
			id: '5',
			title: 'Launch app.taskfyx.com',
			description: 'Deploy the application',
			listId: 'done',
			position: 1,
			members: ['3'],
			tags: ['2'],
			dueDate: null,
			attachments: 0,
			comments: 0,
			progress: 100,
			createdAt: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000).toISOString(),
		},
	];

	// Generate test data
	const testLists = generateTestLists(50, baseLists);
	let lists = $state([...baseLists, ...testLists]);
	
	// Generate test cards, then combine and sort all cards by position within each list
	// Use the initial lists value for test data generation
	const initialLists = [...baseLists, ...testLists];
	const testCards = generateTestCards(500, initialLists, members, tags, baseCards);
	const allCards = [...baseCards, ...testCards];
	
	// Normalize positions to ensure consistent ordering
	const cardsByList: Record<string, any[]> = {};
	allCards.forEach(card => {
		if (!cardsByList[card.listId]) {
			cardsByList[card.listId] = [];
		}
		cardsByList[card.listId].push(card);
	});
	
	// Sort cards within each list and reassign positions
	Object.keys(cardsByList).forEach(listId => {
		cardsByList[listId].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
		cardsByList[listId].forEach((card, index) => {
			card.position = index;
		});
	});
	
	let cards = $state(allCards);

	// Group by selector items
	const groupByItems: Array<{ value: 'lists' | 'members' | 'dueDate' | 'tags'; label: string }> = [
		{ value: 'lists', label: 'Lists' },
		{ value: 'members', label: 'Members' },
		{ value: 'dueDate', label: 'Due Date' },
		{ value: 'tags', label: 'Tags' },
	];

	function getViewIcon(view: string) {
		switch (view) {
			case 'board': return LayoutGridIcon;
			case 'table': return TableIcon;
			case 'list': return ListIcon;
			default: return LayoutGridIcon;
		}
	}

	// Loading state
	let isLoading = $state(true);
	
	// Simulate data loading
	$effect(() => {
		// In real app, this would be an API call
		setTimeout(() => {
			isLoading = false;
		}, 300);
	});

	// Filter cards based on search query
	const filteredCards = $derived(
		searchQuery.trim() === '' 
			? cards 
			: cards.filter(card => {
				const query = searchQuery.toLowerCase();
				return (
					card.title.toLowerCase().includes(query) ||
					card.description?.toLowerCase().includes(query) ||
					card.tags.some(tagId => {
						const tag = tags.find(t => t.id === tagId);
						return tag?.name.toLowerCase().includes(query);
					}) ||
					card.members.some(memberId => {
						const member = members.find(m => m.id === memberId);
						return member?.name.toLowerCase().includes(query);
					})
				);
			})
	);
	
	// Drag and drop handlers for svelte-dnd-action
	function handleCardsUpdate(listId: string, updatedCards: any[]) {
		// Update all cards with the new positions and list assignments
		cards = cards.map(card => {
			const updatedCard = updatedCards.find(c => c.id === card.id);
			if (updatedCard) {
				return updatedCard;
			}
			return card;
		});
		
		console.log(`Updated cards in list ${listId}`);
	}
	
	function handleListsUpdate(updatedLists: any[]) {
		// Update the lists with new positions
		lists = updatedLists;
		console.log('Lists reordered');
	}

	// Drawer action handlers
	function handleAddList(list: { name: string; color: string }) {
		const newList = {
			id: Date.now().toString(),
			name: list.name,
			color: list.color,
			position: lists.length
		};
		lists = [...lists, newList];
		console.log('Added new list:', newList);
	}

	function handleExportData(options: any) {
		console.log('Exporting data with options:', options);
		// In real app, this would trigger download
	}

	function handleInviteMember(email: string, role: any) {
		console.log('Inviting member:', email, 'with role:', role);
		// In real app, this would send invitation
	}

	function handleUpdateMemberRole(memberId: string, role: any) {
		console.log('Updating member role:', memberId, 'to:', role);
		// In real app, this would update member role
	}

	function handleRemoveMember(memberId: string) {
		console.log('Removing member:', memberId);
		// In real app, this would remove member
	}

	function handleCreateAutomation() {
		console.log('Creating new automation');
		// In real app, this would open automation builder
	}

	function handleToggleAutomation(id: string, enabled: boolean) {
		console.log('Toggling automation:', id, 'enabled:', enabled);
		// In real app, this would update automation state
	}

	function handleDeleteAutomation(id: string) {
		console.log('Deleting automation:', id);
		// In real app, this would delete automation
	}

	function handleEditAutomation(id: string) {
		console.log('Editing automation:', id);
		// In real app, this would open automation editor
	}

	function handleConnectIntegration(integrationId: string) {
		console.log('Connecting integration:', integrationId);
		// In real app, this would start OAuth flow
	}

	function handleDisconnectIntegration(integrationId: string) {
		console.log('Disconnecting integration:', integrationId);
		// In real app, this would disconnect integration
	}

	function handleConfigureIntegration(integrationId: string) {
		console.log('Configuring integration:', integrationId);
		// In real app, this would open integration settings
	}


	function handleViewCard(card: any) {
		selectedCard = card;
		viewCardDrawerOpen = true;
	}

	function handleUpdateCard(cardId: string, updates: any) {
		cards = cards.map(card => 
			card.id === cardId ? { ...card, ...updates, updatedAt: new Date().toISOString() } : card
		);
		if (selectedCard?.id === cardId) {
			selectedCard = { ...selectedCard, ...updates };
		}
		console.log('Updated card:', cardId, updates);
	}

	function handleDeleteCard(cardId: string) {
		cards = cards.filter(card => card.id !== cardId);
		viewCardDrawerOpen = false;
		selectedCard = null;
		console.log('Deleted card:', cardId);
	}

	function handleArchiveCard(cardId: string) {
		cards = cards.map(card => 
			card.id === cardId ? { ...card, archived: true } : card
		);
		console.log('Archived card:', cardId);
	}

	function handleAddComment(cardId: string, comment: string) {
		cards = cards.map(card => 
			card.id === cardId ? { ...card, comments: card.comments + 1 } : card
		);
		console.log('Added comment to card:', cardId, comment);
	}

	function handleQuickAddCard(title: string, listId: string) {
		const newCard = {
			id: Date.now().toString(),
			title,
			description: '',
			listId,
			members: [],
			tags: [],
			dueDate: null,
			attachments: 0,
			comments: 0,
			position: cards.filter(c => c.listId === listId).length,
			createdAt: new Date().toISOString(),
			archived: false,
			progress: 0
		};
		cards = [...cards, newCard];
	}

	function handleOpenAddCardDrawer(listId?: string) {
		selectedListId = listId;
		addCardDrawerOpen = true;
	}

	function handleCreateCard(cardData: any) {
		const newCard = {
			id: Date.now().toString(),
			title: cardData.title,
			description: cardData.description || '',
			listId: cardData.listId,
			members: cardData.members,
			tags: cardData.tags,
			dueDate: cardData.dueDate || null,
			attachments: 0,
			comments: 0,
			position: cards.filter(c => c.listId === cardData.listId).length,
			createdAt: new Date().toISOString(),
			archived: false,
			todos: cardData.todos || [],
			progress: cardData.todos?.length > 0 ? 
				Math.round((cardData.todos.filter((t: any) => t.completed).length / cardData.todos.length) * 100) : 0
		};
		cards = [...cards, newCard];
	}
</script>

<Sidebar.Provider>
	<AppSidebar />
	<Sidebar.Inset>
		<div class="flex flex-col h-full min-w-0">
			<!-- Header -->
			<header class="bg-background border-b flex h-14 shrink-0 items-center justify-between px-4">
				<!-- Left section -->
				<div class="flex items-center gap-2 flex-1 min-w-0">
					<Sidebar.Trigger class="-ml-1" />
					<Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
					<Breadcrumb.Root>
						<Breadcrumb.List>
							<Breadcrumb.Item>
								<Breadcrumb.Link href="/workspaces">Workspaces</Breadcrumb.Link>
							</Breadcrumb.Item>
							<Breadcrumb.Separator />
							<Breadcrumb.Item>
								<Breadcrumb.Page>{workspace.name}</Breadcrumb.Page>
							</Breadcrumb.Item>
						</Breadcrumb.List>
					</Breadcrumb.Root>
				</div>
				
				<!-- Center section - Search -->
				<div class="flex-shrink-0">
					<SearchInput
						bind:value={searchQuery}
						placeholder="Search cards..."
						class="w-[400px]"
						inputClass="bg-transparent border-muted-foreground/20 shadow-none h-9 text-sm"
					/>
				</div>
				
				<!-- Right section - Action buttons -->
				<div class="flex items-center gap-2 flex-1 justify-end min-w-0">
					<IconButton
						icon={PlugIcon}
						variant="outline"
						class="px-4 py-2.5"
						aria-label="Integrations"
						onclick={() => integrationsDrawerOpen = true}
					/>
					<IconButton
						icon={WorkflowIcon}
						variant="default"
						class="px-4 py-2.5"
						aria-label="Automations"
						onclick={() => automationsDrawerOpen = true}
					/>
				</div>
			</header>

			<!-- Workspace Header -->
			<div class="border-b bg-muted/5 px-4 py-3">
				<div class="grid grid-cols-3 items-center">
					<!-- Left: View Toggle -->
					<div class="flex justify-start">
						<Button
							variant="outline"
							class="px-3 py-1.5 border-border hover:bg-muted/50"
							onclick={() => viewSelectorDrawerOpen = true}
						>
							{#if currentView === 'board'}
								<LayoutGridIcon class="h-4 w-4" />
							{:else if currentView === 'table'}
								<TableIcon class="h-4 w-4" />
							{:else if currentView === 'list'}
								<ListIcon class="h-4 w-4" />
							{/if}
							<span class="text-sm capitalize">{currentView} View</span>
						</Button>
					</div>

					<!-- Middle: Member Avatars -->
					<div class="flex justify-center">
						<AvatarGroup 
							{members}
							max={4}
							size="sm"
							showTooltip={true}
						/>
					</div>

					<!-- Right: Actions -->
					<div class="flex justify-end">
						<div class="flex items-center gap-2">
							<!-- Group By - Only for List View -->
							{#if currentView === 'list'}
								<SelectField
									items={groupByItems}
									bind:value={groupBy}
									label="Group by"
									placeholder="Lists"
								/>
							{/if}
							
							<IconButton
								icon={DownloadIcon}
								variant="outline"
								class="px-4 py-2.5"
								onclick={() => exportDataDrawerOpen = true}
							/>
							
							<IconButton
								icon={Share2Icon}
								variant="outline"
								class="px-4 py-2.5"
								onclick={() => shareWorkspaceDrawerOpen = true}
							/>
						</div>
					</div>
				</div>
			</div>

			<!-- Content Area -->
			<div class="flex-1 overflow-y-auto bg-muted/30 min-w-0">
				{#if currentView === 'board'}
					<BoardView 
						cards={filteredCards} 
						{lists} 
						{members} 
						{tags} 
						{groupBy}
						{isLoading}
						onCardsUpdate={handleCardsUpdate}
						onListsUpdate={handleListsUpdate}
						onCardClick={handleViewCard}
						onAddList={() => addListDrawerOpen = true}
						onOpenAddCardDrawer={handleOpenAddCardDrawer}
					/>
				{:else if currentView === 'table'}
					<TableView 
						cards={filteredCards} 
						{lists} 
						{members} 
						{tags}
						{isLoading} 
						onCardClick={handleViewCard}
						onQuickAddCard={handleQuickAddCard}
						onOpenAddCardDrawer={handleOpenAddCardDrawer}
					/>
				{:else if currentView === 'list'}
					<ListView 
						cards={filteredCards} 
						{lists} 
						{members} 
						{tags} 
						{groupBy}
						{isLoading} 
						onCardClick={handleViewCard}
						onOpenAddCardDrawer={handleOpenAddCardDrawer}
					/>
				{/if}
			</div>

			<!-- Footer Status Bar -->
			<div class="border-t bg-gradient-to-t from-muted/10 to-background px-8 py-3">
				<div class="flex items-center justify-between text-sm">
					<div class="flex items-center gap-4 text-muted-foreground">
						<span class="flex items-center gap-1.5">
							<span class="font-medium text-foreground">{filteredCards.length}</span> 
							{searchQuery && `of ${cards.length}`} Cards in
							<span class="font-medium text-foreground">{lists.length}</span> Lists
						</span>
					</div>
					
					{#if currentView !== 'board'}
						<div class="flex items-center gap-3 text-sm">
							<button 
								class="cursor-pointer text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5"
								onclick={() => handleOpenAddCardDrawer()}
							>
								<PlusIcon class="h-3.5 w-3.5" />
								Add Card
							</button>
							
							{#if groupBy === 'lists'}
								<span class="text-muted-foreground/50">|</span>
								<button 
									class="cursor-pointer text-muted-foreground hover:text-primary transition-colors"
									onclick={() => addListDrawerOpen = true}
								>
									Add List
								</button>
							{/if}
						</div>
					{/if}
					
					<div class="flex items-center gap-6">
						<span class="flex items-center gap-2">
							<span class="w-2 h-2 rounded-full bg-orange-500"></span>
							<span class="text-muted-foreground"><span class="font-medium text-foreground">{filteredCards.filter(c => c.listId !== 'done').length}</span> Pending</span>
						</span>
						<span class="flex items-center gap-2">
							<span class="w-2 h-2 rounded-full bg-green-500"></span>
							<span class="text-muted-foreground"><span class="font-medium text-foreground">{filteredCards.filter(c => c.listId === 'done').length}</span> Completed</span>
						</span>
					</div>
				</div>
			</div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>

<!-- Drawers -->
<AddListDrawer 
	bind:open={addListDrawerOpen} 
	onOpenChange={(open) => addListDrawerOpen = open}
	onAddList={handleAddList}
/>

<ExportDataDrawer
	bind:open={exportDataDrawerOpen}
	onOpenChange={(open) => exportDataDrawerOpen = open}
	onExport={handleExportData}
	{lists}
	{members}
	{tags}
	totalCards={filteredCards.length}
/>

<ShareWorkspaceDrawer
	bind:open={shareWorkspaceDrawerOpen}
	onOpenChange={(open) => shareWorkspaceDrawerOpen = open}
	onInvite={handleInviteMember}
	onUpdateRole={handleUpdateMemberRole}
	onRemoveMember={handleRemoveMember}
	workspaceName={workspace.name}
	members={workspaceMembers}
	{currentUserId}
/>

<AutomationsDrawer
	bind:open={automationsDrawerOpen}
	onOpenChange={(open) => automationsDrawerOpen = open}
	onCreateAutomation={handleCreateAutomation}
	onToggleAutomation={handleToggleAutomation}
	onDeleteAutomation={handleDeleteAutomation}
	onEditAutomation={handleEditAutomation}
	{automations}
/>

<IntegrationsDrawer
	bind:open={integrationsDrawerOpen}
	onOpenChange={(open) => integrationsDrawerOpen = open}
	onConnect={handleConnectIntegration}
	onDisconnect={handleDisconnectIntegration}
	onConfigure={handleConfigureIntegration}
	{connectedIntegrations}
/>


<ViewCardDrawer
	bind:open={viewCardDrawerOpen}
	onOpenChange={(open) => viewCardDrawerOpen = open}
	card={selectedCard}
	{lists}
	{members}
	{tags}
	onUpdateCard={handleUpdateCard}
	onDeleteCard={handleDeleteCard}
	onArchiveCard={handleArchiveCard}
	onAddComment={handleAddComment}
	{currentUserId}
/>

<AddCardDrawer
	bind:open={addCardDrawerOpen}
	onOpenChange={(open) => addCardDrawerOpen = open}
	{lists}
	{members}
	{tags}
	defaultListId={selectedListId}
	onCreateCard={handleCreateCard}
/>

<ViewSelectorDrawer
	bind:open={viewSelectorDrawerOpen}
	onOpenChange={(open) => viewSelectorDrawerOpen = open}
	{currentView}
	onViewChange={(view) => currentView = view}
/>