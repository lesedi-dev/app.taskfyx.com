<script lang="ts">
	import AppSidebar from '$lib/components/app-sidebar.svelte';
	import * as Breadcrumb from '$lib/components/ui/breadcrumb';
	import { Separator } from '$lib/components/ui/separator';
	import * as Sidebar from '$lib/components/ui/sidebar';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Textarea } from '$lib/components/ui/textarea';
	import { Switch } from '$lib/components/ui/switch';
	import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '$lib/components/ui/card';
	import { SelectField } from '$lib/components/ui/custom';
	import * as Avatar from '$lib/components/ui/avatar';
	import CameraIcon from '@lucide/svelte/icons/camera';
	import ShieldIcon from '@lucide/svelte/icons/shield';
	import BellIcon from '@lucide/svelte/icons/bell';
	import PaletteIcon from '@lucide/svelte/icons/palette';
	import LanguagesIcon from '@lucide/svelte/icons/languages';
	import KeyIcon from '@lucide/svelte/icons/key';
	import SmartphoneIcon from '@lucide/svelte/icons/smartphone';
	import MailIcon from '@lucide/svelte/icons/mail';
	import UserIcon from '@lucide/svelte/icons/user';
	import BuildingIcon from '@lucide/svelte/icons/building';
	import MapPinIcon from '@lucide/svelte/icons/map-pin';
	import PhoneIcon from '@lucide/svelte/icons/phone';
	import CheckCircleIcon from '@lucide/svelte/icons/check-circle';
	import AlertCircleIcon from '@lucide/svelte/icons/alert-circle';

	const sections = [
		{ id: 'profile', title: 'Profile', icon: UserIcon },
		{ id: 'security', title: 'Security', icon: ShieldIcon },
		{ id: 'notifications', title: 'Notifications', icon: BellIcon },
		{ id: 'preferences', title: 'Preferences', icon: PaletteIcon }
	];

	// State management
	let activeSection = $state('profile');
	let selectedTheme = $state('system');
	let selectedColor = $state('blue');
	let isSaving = $state(false);
	let showSuccess = $state(false);

	// Mock user data
	let userData = $state({
		name: 'John Doe',
		email: 'john.doe@taskfyx.com',
		bio: 'Product designer passionate about creating intuitive user experiences.',
		department: 'Product Design',
		location: 'San Francisco, CA',
		phone: '+1 (555) 123-4567'
	});

	// Notification settings
	let notifications = $state({
		taskAssignments: true,
		commentsMentions: true,
		projectUpdates: false,
		weeklyDigest: true,
		desktopNotifications: true,
		mobileNotifications: false,
		browserNotifications: true
	});

	// Display settings
	let displaySettings = $state({
		compactMode: false,
		animations: true
	});

	// Mock functions
	function handleSaveProfile() {
		isSaving = true;
		setTimeout(() => {
			isSaving = false;
			showSuccess = true;
			setTimeout(() => showSuccess = false, 3000);
		}, 1000);
	}

	function handleChangePhoto() {
		alert('Photo upload functionality would open here');
	}

	function handleChangePassword() {
		alert('Change password dialog would open here');
	}

	function handleEnable2FA() {
		alert('Two-factor authentication setup would open here');
	}
</script>

<Sidebar.Provider>
	<AppSidebar />
	<Sidebar.Inset>
		<div class="flex h-full flex-col">
			<header class="flex h-14 shrink-0 items-center gap-2 border-b bg-background">
				<div class="flex items-center gap-2 px-4">
					<Sidebar.Trigger class="-ml-1" />
					<Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
					<Breadcrumb.Root>
						<Breadcrumb.List>
							<Breadcrumb.Item>
								<Breadcrumb.Page>Account Settings</Breadcrumb.Page>
							</Breadcrumb.Item>
						</Breadcrumb.List>
					</Breadcrumb.Root>
				</div>
			</header>
			<div class="border-b bg-background px-6 py-4">
				<div class="mx-auto max-w-7xl">
					<div>
						<h1 class="text-2xl font-semibold">Account Settings</h1>
						<p class="mt-1 text-sm text-muted-foreground">
							Manage your account settings and preferences
						</p>
					</div>
				</div>
			</div>
			<div class="flex-1 overflow-y-auto bg-muted/30">
				<div class="p-6">
					<div class="mx-auto w-full max-w-7xl">
						<div class="flex gap-6">
							<aside class="w-52">
								<nav class="space-y-1">
									{#each sections as section}
										<button
											onclick={() => (activeSection = section.id)}
											class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent cursor-pointer {activeSection ===
											section.id
												? 'bg-accent'
												: ''}"
										>
											{#if section.icon}
												<section.icon class="h-4 w-4" />
											{/if}
											{section.title}
										</button>
									{/each}
								</nav>
							</aside>
							<div class="flex-1">
								{#if activeSection === 'profile'}
									<Card class="border-0 shadow-sm">
										<CardHeader>
											<CardTitle>Profile Information</CardTitle>
											<CardDescription>
												Update your personal details and profile photo
											</CardDescription>
										</CardHeader>
										<CardContent class="space-y-6">
											{#if showSuccess}
												<div class="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-800">
													<CheckCircleIcon class="h-4 w-4" />
													Profile updated successfully!
												</div>
											{/if}

											<div class="flex items-center gap-6">
												<Avatar.Root class="h-24 w-24">
													<Avatar.Image src="/avatars/shadcn.jpg" alt="Profile" />
													<Avatar.Fallback>JD</Avatar.Fallback>
												</Avatar.Root>
												<div>
													<Button size="sm" variant="outline" onclick={handleChangePhoto}>
														<CameraIcon class="mr-2 h-4 w-4" />
														Change Photo
													</Button>
													<p class="mt-2 text-xs text-muted-foreground">
														JPG, GIF or PNG. Max size 2MB
													</p>
												</div>
											</div>

											<Separator />

											<div class="grid gap-6 md:grid-cols-2">
												<div class="space-y-2">
													<Label htmlFor="name">Full Name</Label>
													<Input id="name" bind:value={userData.name} />
												</div>
												<div class="space-y-2">
													<Label htmlFor="email">Email Address</Label>
													<Input id="email" type="email" bind:value={userData.email} />
												</div>
												<div class="space-y-2">
													<Label htmlFor="department">Department</Label>
													<Input id="department" bind:value={userData.department} />
												</div>
												<div class="space-y-2">
													<Label htmlFor="location">Location</Label>
													<Input id="location" bind:value={userData.location} />
												</div>
												<div class="space-y-2">
													<Label htmlFor="phone">Phone Number</Label>
													<Input id="phone" type="tel" bind:value={userData.phone} />
												</div>
											</div>

											<div class="space-y-2">
												<Label htmlFor="bio">Bio</Label>
												<Textarea
													id="bio"
													bind:value={userData.bio}
													placeholder="Tell us about yourself"
													class="resize-none"
												/>
											</div>

											<Separator />

											<div class="flex gap-2">
												<Button onclick={handleSaveProfile} disabled={isSaving}>
													{#if isSaving}
														<div class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent"></div>
														Saving...
													{:else}
														Save Changes
													{/if}
												</Button>
												<Button variant="outline">Cancel</Button>
											</div>
										</CardContent>
									</Card>
								{:else if activeSection === 'security'}
									<Card class="border-0 shadow-sm">
										<CardHeader>
											<CardTitle>Security Settings</CardTitle>
											<CardDescription>
												Manage your password and security preferences
											</CardDescription>
										</CardHeader>
										<CardContent class="space-y-4">
											<div class="rounded-lg border p-4">
												<div class="flex items-center justify-between">
													<div class="flex items-center gap-3">
														<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
															<KeyIcon class="h-5 w-5 text-muted-foreground" />
														</div>
														<div>
															<h3 class="text-sm font-medium">Password</h3>
															<p class="text-xs text-muted-foreground">Last changed 3 months ago</p>
														</div>
													</div>
													<Button variant="outline" size="sm" onclick={handleChangePassword}>
														Change Password
													</Button>
												</div>
											</div>

											<div class="rounded-lg border p-4">
												<div class="flex items-center justify-between">
													<div class="flex items-center gap-3">
														<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
															<SmartphoneIcon class="h-5 w-5 text-muted-foreground" />
														</div>
														<div>
															<h3 class="text-sm font-medium">Two-Factor Authentication</h3>
															<p class="text-xs text-muted-foreground">
																Add an extra layer of security
															</p>
														</div>
													</div>
													<Button variant="outline" size="sm" onclick={handleEnable2FA}>
														Enable 2FA
													</Button>
												</div>
											</div>

											<div class="rounded-lg border p-4">
												<div class="flex items-center justify-between">
													<div class="flex items-center gap-3">
														<div class="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
															<MailIcon class="h-5 w-5 text-muted-foreground" />
														</div>
														<div class="flex-1">
															<h3 class="text-sm font-medium">Security Notifications</h3>
															<p class="text-xs text-muted-foreground">
																Get alerts about suspicious account activity
															</p>
														</div>
													</div>
													<Switch checked={true} />
												</div>
											</div>

											<Separator />

											<div>
												<h3 class="mb-3 text-sm font-medium">Recent Activity</h3>
												<div class="space-y-2">
													<div class="flex items-center justify-between rounded-lg bg-muted/50 p-3 text-sm">
														<div>
															<p class="font-medium">Login from Chrome on MacOS</p>
															<p class="text-xs text-muted-foreground">San Francisco, CA • 192.168.1.1</p>
														</div>
														<span class="text-xs text-muted-foreground">2 hours ago</span>
													</div>
													<div class="flex items-center justify-between rounded-lg bg-muted/50 p-3 text-sm">
														<div>
															<p class="font-medium">Login from Safari on iPhone</p>
															<p class="text-xs text-muted-foreground">San Francisco, CA • 192.168.1.2</p>
														</div>
														<span class="text-xs text-muted-foreground">Yesterday</span>
													</div>
												</div>
											</div>
										</CardContent>
									</Card>
								{:else if activeSection === 'notifications'}
									<Card class="border-0 shadow-sm">
										<CardHeader>
											<CardTitle>Notification Preferences</CardTitle>
											<CardDescription>
												Choose how you want to be notified about activity
											</CardDescription>
										</CardHeader>
										<CardContent class="space-y-6">
											<div>
												<h3 class="mb-4 text-sm font-medium">Email Notifications</h3>
												<div class="space-y-3">
													<div class="flex items-center justify-between rounded-lg border p-4">
														<div class="flex-1">
															<label for="task-assignments" class="cursor-pointer text-sm font-medium">
																Task assignments
															</label>
															<p class="mt-1 text-xs text-muted-foreground">
																When someone assigns you a task
															</p>
														</div>
														<Switch id="task-assignments" bind:checked={notifications.taskAssignments} />
													</div>
													<div class="flex items-center justify-between rounded-lg border p-4">
														<div class="flex-1">
															<label for="comments-mentions" class="cursor-pointer text-sm font-medium">
																Comments and mentions
															</label>
															<p class="mt-1 text-xs text-muted-foreground">
																When you're mentioned in comments
															</p>
														</div>
														<Switch id="comments-mentions" bind:checked={notifications.commentsMentions} />
													</div>
													<div class="flex items-center justify-between rounded-lg border p-4">
														<div class="flex-1">
															<label for="project-updates" class="cursor-pointer text-sm font-medium">
																Project updates
															</label>
															<p class="mt-1 text-xs text-muted-foreground">
																Updates about projects you're part of
															</p>
														</div>
														<Switch id="project-updates" bind:checked={notifications.projectUpdates} />
													</div>
													<div class="flex items-center justify-between rounded-lg border p-4">
														<div class="flex-1">
															<label for="weekly-digest" class="cursor-pointer text-sm font-medium">
																Weekly digest
															</label>
															<p class="mt-1 text-xs text-muted-foreground">
																Summary of your weekly activity
															</p>
														</div>
														<Switch id="weekly-digest" bind:checked={notifications.weeklyDigest} />
													</div>
												</div>
											</div>

											<Separator />

											<div>
												<h3 class="mb-4 text-sm font-medium">Push Notifications</h3>
												<div class="space-y-3">
													<div class="flex items-center justify-between rounded-lg border p-4">
														<div class="flex-1">
															<label for="desktop-notifications" class="cursor-pointer text-sm font-medium">
																Desktop notifications
															</label>
															<p class="mt-1 text-xs text-muted-foreground">
																Show notifications on your desktop
															</p>
														</div>
														<Switch id="desktop-notifications" bind:checked={notifications.desktopNotifications} />
													</div>
													<div class="flex items-center justify-between rounded-lg border p-4">
														<div class="flex-1">
															<label for="mobile-notifications" class="cursor-pointer text-sm font-medium">
																Mobile notifications
															</label>
															<p class="mt-1 text-xs text-muted-foreground">
																Push notifications on mobile devices
															</p>
														</div>
														<Switch id="mobile-notifications" bind:checked={notifications.mobileNotifications} />
													</div>
													<div class="flex items-center justify-between rounded-lg border p-4">
														<div class="flex-1">
															<label for="browser-notifications" class="cursor-pointer text-sm font-medium">
																Browser notifications
															</label>
															<p class="mt-1 text-xs text-muted-foreground">
																In-browser popup notifications
															</p>
														</div>
														<Switch id="browser-notifications" bind:checked={notifications.browserNotifications} />
													</div>
												</div>
											</div>
										</CardContent>
									</Card>
								{:else if activeSection === 'preferences'}
									<Card class="border-0 shadow-sm">
										<CardHeader>
											<CardTitle>Preferences</CardTitle>
											<CardDescription>
												Customize your workspace appearance and regional settings
											</CardDescription>
										</CardHeader>
										<CardContent class="space-y-6">
											<!-- Theme & Display Section -->
											<div>
												<h3 class="mb-4 text-sm font-medium">Theme & Display</h3>
												<div class="space-y-4">
													<div>
														<Label class="mb-3 block text-xs">Theme</Label>
														<div class="grid grid-cols-3 gap-3">
															{#each [{ value: 'light', label: 'Light', icon: '☀️' }, { value: 'dark', label: 'Dark', icon: '🌙' }, { value: 'system', label: 'System', icon: '💻' }] as theme}
																<button
																	onclick={() => (selectedTheme = theme.value)}
																	class="cursor-pointer rounded-lg border-2 p-3 text-center transition-all hover:bg-muted/50 {selectedTheme ===
																	theme.value
																		? 'border-primary bg-muted/20'
																		: 'border-muted'}"
																>
																	<div class="mb-1 text-xl">{theme.icon}</div>
																	<span class="text-xs font-medium">{theme.label}</span>
																</button>
															{/each}
														</div>
													</div>

													<div>
														<Label class="mb-3 block text-xs">Accent Color</Label>
														<div class="flex gap-2">
															{#each [{ value: 'blue', class: 'bg-blue-500' }, { value: 'purple', class: 'bg-purple-500' }, { value: 'green', class: 'bg-green-500' }, { value: 'orange', class: 'bg-orange-500' }, { value: 'pink', class: 'bg-pink-500' }] as color}
																<button
																	onclick={() => (selectedColor = color.value)}
																	class="cursor-pointer h-8 w-8 rounded-full {color.class} border-4 transition-all hover:scale-110 {selectedColor ===
																	color.value
																		? 'border-foreground shadow-md'
																		: 'border-transparent'}"
																></button>
															{/each}
														</div>
													</div>

													<div class="space-y-3">
														<div class="flex items-center justify-between rounded-lg border p-3">
															<div class="flex-1">
																<label for="compact-mode" class="cursor-pointer text-sm font-medium">
																	Compact Mode
																</label>
																<p class="mt-0.5 text-xs text-muted-foreground">
																	Reduce spacing between elements
																</p>
															</div>
															<Switch id="compact-mode" bind:checked={displaySettings.compactMode} />
														</div>
														<div class="flex items-center justify-between rounded-lg border p-3">
															<div class="flex-1">
																<label for="animations" class="cursor-pointer text-sm font-medium">
																	Animations
																</label>
																<p class="mt-0.5 text-xs text-muted-foreground">
																	Enable smooth transitions and effects
																</p>
															</div>
															<Switch id="animations" bind:checked={displaySettings.animations} />
														</div>
													</div>
												</div>
											</div>

											<Separator />

											<!-- Language & Regional Settings Section -->
											<div>
												<h3 class="mb-4 text-sm font-medium">Language & Regional Settings</h3>
												<div class="grid gap-4 md:grid-cols-2">
													<div class="space-y-2">
														<Label>Language</Label>
														<SelectField
															id="language"
															items={[
																{ value: 'en-US', label: 'English (US)' },
																{ value: 'es', label: 'Spanish' },
																{ value: 'fr', label: 'French' },
																{ value: 'de', label: 'German' },
																{ value: 'ja', label: 'Japanese' }
															]}
															value="en-US"
															placeholder="Select language"
														/>
													</div>

													<div class="space-y-2">
														<Label>Timezone</Label>
														<SelectField
															id="timezone"
															items={[
																{ value: 'PT', label: 'Pacific Time (PT)' },
																{ value: 'ET', label: 'Eastern Time (ET)' },
																{ value: 'CET', label: 'Central European Time (CET)' },
																{ value: 'JST', label: 'Japan Standard Time (JST)' }
															]}
															value="PT"
															placeholder="Select timezone"
														/>
													</div>

												</div>
											</div>
										</CardContent>
									</Card>
								{/if}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
