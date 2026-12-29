import {Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems} from '@headlessui/react'
import {Bars3Icon, XMarkIcon} from '@heroicons/react/24/outline'
import {Link, usePage} from "@inertiajs/react";
import {
    root_path,
} from "~/routes";
import useI18n from "~/hooks/useI18n";
import Logo from "~/components/Logo";
import {LiaChevronDownSolid, LiaHomeSolid, LiaKeySolid, LiaUserCircleSolid, LiaBellSolid} from "react-icons/lia";

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}

const MENU_ITEM_CLASS =
    'flex items-center gap-2 px-4 py-3 text-sm text-gray-700 data-focus:bg-gray-100 dark:text-gray-300 dark:data-focus:bg-gray-700'

function AppNavigation() {
    const { t } = useI18n();
    const { current_user } = usePage().props
    const {url} = usePage()
    const isCurrent = (href) => {
        if (href === '#' || href === '') return false
        if (url === root_path()) return false
        return url.startsWith(href)
    }

    const unreadCount = current_user?.notifications_count || 0;

    const navigation = [
        // {name: "Portfolio", href: projects_path()},
        // {name: "O mnie", href: about_path()},
        // {name: "Kontakt", href: contact_path()}
    ]
    // if (current_user && current_user.canViewUsers) {
    //     navigation.push({
    //         name: t('menu.Users'), href: users_path()
    //     })
    // }
    // if (current_user && current_user.canViewContacts) {
    //     navigation.push({
    //         name: t('menu.Contacts'), href: contacts_path()
    //     })
    // } else {
    //     navigation.push({
    //         name: t('menu.Contact'), href: new_contact_path()
    //     })
    // }

    return (
        <>
        <Disclosure as="nav" className="header relative border-b border-gray-300 bg-white/70 backdrop-blur-md sticky top-0 z-[100]">
            <div className="max-w-4xl mx-auto flex-1 relative top-[240px]">
                <div className="relative flex items-center justify-between">

                    {/* Mobile menu button */}
                    <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                        <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-500 hover:bg-gray-100 focus:outline-none">
                            <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden"/>
                            <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block"/>
                        </DisclosureButton>
                    </div>

                    <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                        <div className="flex shrink-0 items-center">
                            <Link href={root_path()}>
                                <LiaHomeSolid className="h-7 w-7 text-white" />
                            </Link>
                        </div>

                        <div className="hidden sm:ml-10 sm:block">
                            <div className="flex space-x-2">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={classNames(
                                            isCurrent(item.href)
                                                ? 'bg-white text-primary-700' : 'text-slate-100',
                                            'rounded-xl px-4 py-2 text-md font-semibold transition-all'
                                        )}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/*{!current_user && (*/}
                        {/*    <Link*/}
                        {/*        href={new_session_path()}*/}
                        {/*        className="text-md font-bold text-slate-700 hover:text-blue-600 transition-colors"*/}
                        {/*    >*/}
                        {/*        Login*/}
                        {/*    </Link>*/}
                        {/*)}*/}

                        {current_user && (
                            <Menu as="div" className="relative ml-3">
                                <MenuButton
                                    className="flex text-slate-100 hover:text-blue-600 hover:bg-slate-100 hover:font-bold px-2 py-2 transition-all"
                                    aria-label={t('menu.UserOptions')}
                                >
                                    <span>{current_user.login}</span>
                                    <LiaChevronDownSolid aria-hidden="true" className="text-xs" />
                                    <span className="sr-only">Otwiera menu usera</span>
                                </MenuButton>
                                <MenuItems className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-xl bg-white py-2 shadow-xl border border-gray-100 focus:outline-none transition">
                                    {/*<MenuItem>*/}
                                    {/*    <Link href={notifications_path()} className={MENU_ITEM_CLASS}>*/}
                                    {/*        <span className="flex items-center gap-2">*/}
                                    {/*            <LiaBellSolid aria-hidden="true" className="text-lg" />*/}
                                    {/*            {t('menu.Notifications')}*/}
                                    {/*        </span>*/}
                                    {/*        {unreadCount > 0 && (*/}
                                    {/*            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">*/}
                                    {/*                {unreadCount}*/}
                                    {/*            </span>*/}
                                    {/*        )}*/}
                                    {/*    </Link>*/}
                                    {/*</MenuItem>*/}
                                    {/*<MenuItem>*/}
                                    {/*    <Link href={edit_profile_path(current_user.profile_id)} className={MENU_ITEM_CLASS}>*/}
                                    {/*        <LiaUserCircleSolid aria-hidden="true" />*/}
                                    {/*        {t('menu.Profile')}*/}
                                    {/*    </Link>*/}
                                    {/*</MenuItem>*/}
                                    {/*<MenuItem>*/}
                                    {/*    <Link href={edit_password_path()} className={MENU_ITEM_CLASS}>*/}
                                    {/*        <LiaKeySolid aria-hidden="true" />*/}
                                    {/*        {t('nav.change_password')}*/}
                                    {/*    </Link>*/}
                                    {/*</MenuItem>*/}
                                    {/*<hr className="my-1 border-gray-100" />*/}
                                    <MenuItem>
                                        <Link href={logout_path()} method="get" as="button" className={`w-full text-left text-red-700 dark:text-red-400 ${MENU_ITEM_CLASS}`}>
                                            Logout
                                        </Link>
                                    </MenuItem>
                                </MenuItems>
                            </Menu>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Panel */}
            <DisclosurePanel className="sm:hidden bg-white border-t border-gray-100">
                <div className="space-y-1 px-4 pt-2 pb-6">
                    {navigation.map((item) => (
                        <DisclosureButton
                            key={item.name}
                            as={Link}
                            href={item.href}
                            className={classNames(
                                isCurrent(item.href) ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-gray-50',
                                'block rounded-lg px-3 py-3 text-base font-bold',
                            )}
                        >
                            {item.name}
                        </DisclosureButton>
                    ))}
                </div>
            </DisclosurePanel>
        </Disclosure>
        </>
    )
}

export default AppNavigation;
