
// You can find instructions for this file here:
// http://www.treeview.net

// Decide if the names are links or just the icons
USETEXTLINKS = 1;  //replace 0 with 1 for hyperlinks

// Decide if the tree is to start all open or just showing the root folders
STARTALLOPEN = 0; //replace 0 with 1 to show the whole tree

ICONPATH = 'icons/'; //change if the gif's folder is a subfolder, for example: 'images/'
  foldersTree = gFld("OpenL Developer Guide", "");
aux1 = insFld(foldersTree, gFld("Preface", "__Preface.html#preface1"));
insDoc(aux1, gLnk("R", "Audience", "__Audience.html#audience2"));
insDoc(aux1, gLnk("R", "Related Information", "__RelatedInformation.html#related_information3"));
insDoc(aux1, gLnk("R", "Typographic Conventions", "__TypographicConventions.html#typographic_conventions4"));
aux1 = insFld(foldersTree, gFld("Chapter 1: Introducing OpenL Tablets", "__IntroducingOpenLTablets.html#chapter_1_introducing_openl_tablets5"));
insDoc(aux1, gLnk("R", "What Is OpenL Tablets?", "__WhatIsOpenLTablets.html#what_is_openl_tablets6"));
aux2 = insFld(aux1, gFld("Basic Concepts", "__BasicConcepts.html#basic_concepts7"));
insDoc(aux2, gLnk("R", "Rules", "__Rules.html#rules8"));
insDoc(aux2, gLnk("R", "Tables", "__Tables.html#tables9"));
insDoc(aux2, gLnk("R", "Projects", "__Projects.html#projects10"));
insDoc(aux2, gLnk("R", "Wrappers", "__Wrappers.html#wrappers11"));
insDoc(aux2, gLnk("R", "Execution mode for OpenL project", "__ExecutionModeForOpenLProject.html#execution_mode_for_openl_project12"));
insDoc(aux1, gLnk("R", "System Overview", "__SystemOverview.html#system_overview13"));
insDoc(aux1, gLnk("R", "Installing OpenL Tablets", "__InstallingOpenLTablets.html#installing_openl_tablets14"));
aux2 = insFld(aux1, gFld("Tutorials and Examples", "__TutorialsAndExamples.html#tutorials_and_examples15"));
insDoc(aux2, gLnk("R", "Tutorials", "__Tutorials.html#tutorials16"));
insDoc(aux2, gLnk("R", "Examples", "__Examples.html#examples17"));
aux1 = insFld(foldersTree, gFld("Chapter 2: OpenL Tablets Rules Projects", "__OpenLTabletsRulesProjects.html#chapter_2_openl_tablets_rules_projects18"));
aux2 = insFld(aux1, gFld("Rules project descriptor", "__RulesProjectDescriptor.html#rules_project_descriptor19"));
insDoc(aux2, gLnk("R", "Quick Overview", "__QuickOverview.html#quick_overview20"));
insDoc(aux2, gLnk("R", "Descriptor Elements", "__DescriptorElements.html#descriptor_elements21"));
insDoc(aux1, gLnk("R", "Project resolving", "__ProjectResolving.html#project_resolving25"));
aux2 = insFld(aux1, gFld("How to start with OpenL Rules Project", "__HowToStartWithOpenLRulesProject.html#how_to_start_with_openl_rules_project29"));
insDoc(aux2, gLnk("R", "Create project using Maven archetype", "__CreateProjectUsingMavenArchetype.html#create_project_using_maven_archetype30"));
insDoc(aux2, gLnk("R", "Edit rules", "__EditRules.html#edit_rules31"));
insDoc(aux2, gLnk("R", "Generating a Wrapper", "__GeneratingAWrapper.html#generating_a_wrapper32"));
insDoc(aux1, gLnk("R", "Customizing Table Properties", "__CustomizingTableProperties.html#customizing_table_properties38"));
insDoc(aux1, gLnk("R", "Module Dependencies", "__ModuleDependencies.html#module_dependencies39"));
aux1 = insFld(foldersTree, gFld("Index", "__Index.html#index41"));
