<script lang="ts" module>
	import AudioWaveformIcon from "@lucide/svelte/icons/audio-waveform";
	import Folders from "@lucide/svelte/icons/folders";
	import BotIcon from "@lucide/svelte/icons/bot";
	import ChartPieIcon from "@lucide/svelte/icons/chart-pie";
	import CommandIcon from "@lucide/svelte/icons/command";
	import FrameIcon from "@lucide/svelte/icons/frame";
	import GalleryVerticalEndIcon from "@lucide/svelte/icons/gallery-vertical-end";
	import MapIcon from "@lucide/svelte/icons/map";
	import BellRing from "@lucide/svelte/icons/bell-ring";
	import LayoutDashboard from "@lucide/svelte/icons/layout-dashboard";
	import UserIcon from "@lucide/svelte/icons/user";
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";

	// This is sample data.
	const data = {
		user: {
			name: "John Doe",
			email: "john.doe@taskfyx.com",
			avatar: "/avatars/shadcn.jpg",
		},
		teams: [
			{
				name: "Taskfy X Pro",
				logo: GalleryVerticalEndIcon,
				plan: "Enterprise",
			},
			{
				name: "Personal Workspace",
				logo: AudioWaveformIcon,
				plan: "Starter",
			},
			{
				name: "Demo Team",
				logo: CommandIcon,
				plan: "Free",
			},
		],
		navMain: [
			{
				title: "Dashboard",
				url: "/dashboard",
				icon: LayoutDashboard,
			},
			{
				title: "Workspaces",
				url: "/workspaces",
				icon: Folders,
			},
			{
				title: "Notifications",
				url: "/notifications",
				icon: BellRing,
			}
		],
	};
</script>

<script lang="ts">
	import { page } from '$app/stores';
	import NavMain from "./nav-main.svelte";
	import NavProjects from "./nav-projects.svelte";
	import NavUser from "./nav-user.svelte";
	import TeamSwitcher from "./team-switcher.svelte";
	import * as Sidebar from "$lib/components/ui/sidebar";
	import type { ComponentProps } from "svelte";

	let {
		ref = $bindable(null),
		collapsible = "icon",
		...restProps
	}: ComponentProps<typeof Sidebar.Root> = $props();

	// Create reactive navigation items with active state based on current URL
	const navItems = $derived(
		data.navMain.map(item => ({
			...item,
			isActive: $page.url.pathname.startsWith(item.url)
		}))
	);

</script>

<Sidebar.Root {collapsible} {...restProps}>
	<Sidebar.Header>
		<TeamSwitcher teams={data.teams} />
	</Sidebar.Header>
	<Sidebar.Content>
		<NavMain items={navItems} />
	</Sidebar.Content>
	<Sidebar.Footer>
		<NavUser user={data.user} />
	</Sidebar.Footer>
	<Sidebar.Rail />
</Sidebar.Root>
