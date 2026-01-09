<script lang="ts">
	import AppSidebar from "$lib/components/app-sidebar.svelte";
	import * as Breadcrumb from "$lib/components/ui/breadcrumb";
	import { Separator } from "$lib/components/ui/separator";
	import * as Sidebar from "$lib/components/ui/sidebar";
	import { Button } from "$lib/components/ui/button";
	import CheckIcon from "@lucide/svelte/icons/check";
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import DownloadIcon from "@lucide/svelte/icons/download";
	import RocketIcon from "@lucide/svelte/icons/rocket";
	import ZapIcon from "@lucide/svelte/icons/zap";
	import BuildingIcon from "@lucide/svelte/icons/building";

	const plans = [
		{
			name: "Free",
			price: "$0",
			period: "forever",
			description: "Perfect for personal use and small projects",
			features: [
				"Up to 3 workspaces",
				"5 team members per workspace",
				"Basic task management",
				"1GB storage",
				"Community support",
			],
			icon: RocketIcon,
			current: false,
		},
		{
			name: "Starter",
			price: "$12",
			period: "per user/month",
			description: "Great for growing teams and startups",
			features: [
				"Unlimited workspaces",
				"25 team members per workspace",
				"Advanced task features",
				"10GB storage",
				"Priority email support",
				"Custom fields",
				"Time tracking",
			],
			icon: ZapIcon,
			current: true,
			popular: true,
		},
		{
			name: "Enterprise",
			price: "$29",
			period: "per user/month",
			description: "For large organizations with advanced needs",
			features: [
				"Everything in Starter",
				"Unlimited team members",
				"100GB storage",
				"24/7 phone support",
				"Advanced security features",
				"Custom integrations",
				"Dedicated account manager",
				"SLA guarantee",
			],
			icon: BuildingIcon,
			current: false,
		},
	];

	const invoices = [
		{ id: "INV-2024-001", date: "Jan 1, 2024", amount: "$144.00", status: "Paid" },
		{ id: "INV-2023-012", date: "Dec 1, 2023", amount: "$144.00", status: "Paid" },
		{ id: "INV-2023-011", date: "Nov 1, 2023", amount: "$144.00", status: "Paid" },
		{ id: "INV-2023-010", date: "Oct 1, 2023", amount: "$144.00", status: "Paid" },
	];
</script>

<Sidebar.Provider>
	<AppSidebar />
	<Sidebar.Inset>
		<header
			class="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear"
		>
			<div class="flex items-center gap-2 px-4">
				<Sidebar.Trigger class="-ml-1" />
				<Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
				<Breadcrumb.Root>
					<Breadcrumb.List>
						<Breadcrumb.Item>
							<Breadcrumb.Page>Billing</Breadcrumb.Page>
						</Breadcrumb.Item>
					</Breadcrumb.List>
				</Breadcrumb.Root>
			</div>
		</header>
		<div class="flex flex-1 flex-col gap-4 p-4 pt-0">
			<div>
				<h1 class="text-2xl font-bold tracking-tight">Billing & Subscription</h1>
				<p class="text-muted-foreground">Manage your subscription and billing details</p>
			</div>

			<div class="rounded-lg border bg-muted/50 p-6">
				<div class="flex items-center justify-between">
					<div>
						<h3 class="text-lg font-semibold">Current Plan: Starter</h3>
						<p class="text-sm text-muted-foreground">$12 per user/month • 12 team members</p>
					</div>
					<div class="text-right">
						<p class="text-2xl font-bold">$144.00</p>
						<p class="text-sm text-muted-foreground">Next billing: Feb 1, 2024</p>
					</div>
				</div>
			</div>

			<div>
				<h2 class="mb-4 text-xl font-semibold">Available Plans</h2>
				<div class="grid gap-4 md:grid-cols-3">
					{#each plans as plan}
						<div
							class="relative rounded-lg border p-6 {plan.current
								? 'border-primary bg-primary/5'
								: ''}"
						>
							{#if plan.popular}
								<div
									class="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
								>
									Most Popular
								</div>
							{/if}
							<div class="flex items-center gap-3">
								<plan.icon class="h-8 w-8 text-primary" />
								<h3 class="text-lg font-semibold">{plan.name}</h3>
							</div>
							<div class="mt-4">
								<span class="text-3xl font-bold">{plan.price}</span>
								<span class="text-sm text-muted-foreground"> {plan.period}</span>
							</div>
							<p class="mt-2 text-sm text-muted-foreground">{plan.description}</p>
							<ul class="mt-4 space-y-2">
								{#each plan.features as feature}
									<li class="flex items-center gap-2 text-sm">
										<CheckIcon class="h-4 w-4 text-primary" />
										{feature}
									</li>
								{/each}
							</ul>
							<Button class="mt-6 w-full" variant={plan.current ? "outline" : "default"}>
								{plan.current ? "Current Plan" : "Upgrade"}
							</Button>
						</div>
					{/each}
				</div>
			</div>

			<div class="mt-8">
				<h2 class="mb-4 text-xl font-semibold">Payment Method</h2>
				<div class="rounded-lg border p-6">
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-4">
							<CreditCardIcon class="h-8 w-8 text-muted-foreground" />
							<div>
								<p class="font-medium">Visa ending in 4242</p>
								<p class="text-sm text-muted-foreground">Expires 12/2025</p>
							</div>
						</div>
						<Button variant="outline" size="sm">Update</Button>
					</div>
				</div>
			</div>

			<div class="mt-8">
				<h2 class="mb-4 text-xl font-semibold">Billing History</h2>
				<div class="rounded-lg border">
					<table class="w-full">
						<thead>
							<tr class="border-b">
								<th class="p-4 text-left text-sm font-medium">Invoice</th>
								<th class="p-4 text-left text-sm font-medium">Date</th>
								<th class="p-4 text-left text-sm font-medium">Amount</th>
								<th class="p-4 text-left text-sm font-medium">Status</th>
								<th class="p-4 text-left text-sm font-medium"></th>
							</tr>
						</thead>
						<tbody>
							{#each invoices as invoice}
								<tr class="border-b">
									<td class="p-4 text-sm">{invoice.id}</td>
									<td class="p-4 text-sm">{invoice.date}</td>
									<td class="p-4 text-sm">{invoice.amount}</td>
									<td class="p-4">
										<span
											class="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800"
										>
											{invoice.status}
										</span>
									</td>
									<td class="p-4">
										<Button variant="ghost" size="sm">
											<DownloadIcon class="h-4 w-4" />
										</Button>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>