
// You can find instructions for this file here:
// http://www.treeview.net

// Decide if the names are links or just the icons
USETEXTLINKS = 1;  //replace 0 with 1 for hyperlinks

// Decide if the tree is to start all open or just showing the root folders
STARTALLOPEN = 0; //replace 0 with 1 to show the whole tree

ICONPATH = 'icons/'; //change if the gif's folder is a subfolder, for example: 'images/'
  foldersTree = gFld("Exigen Application", "");
aux1 = insFld(foldersTree, gFld("Table of Contents", "__TableOfContents.html#table_of_contents1"));
aux1 = insFld(foldersTree, gFld(" Introduction", "__Introduction.html#introduction2"));
aux1 = insFld(foldersTree, gFld("Links", "__Links.html#links3"));
aux1 = insFld(foldersTree, gFld("Getting started", "__GettingStarted.html#getting_started4"));
aux1 = insFld(foldersTree, gFld("Overview of Field Mapping Algorithm", "__OverviewOfFieldMappingAlgorithm.html#overview_of_field_mapping_algorithm5"));
aux1 = insFld(foldersTree, gFld("Mappings", "__Mappings.html#mappings6"));
insDoc(aux1, gLnk("R", "Rules file format", "__RulesFileFormat.html#rules_file_format7"));
aux2 = insFld(aux1, gFld("Basic property mapping", "__BasicPropertyMapping.html#basic_property_mapping8"));
insDoc(aux2, gLnk("R", "Simple property mapping", "__SimplePropertyMapping.html#simple_property_mapping9"));
insDoc(aux2, gLnk("R", "Implicit property mapping", "__ImplicitPropertyMapping.html#implicit_property_mapping10"));
insDoc(aux2, gLnk("R", "Recursive mapping", "__RecursiveMapping.html#recursive_mapping11"));
insDoc(aux2, gLnk("R", "Data type conversion", "__DataTypeConversion.html#data_type_conversion12"));
insDoc(aux2, gLnk("R", "String to Date conversion", "__StringToDateConversion.html#string_to_date_conversion13"));
insDoc(aux1, gLnk("R", "One way mapping", "__OneWayMapping.html#one_way_mapping14"));
aux2 = insFld(aux1, gFld("Custom converters", "__CustomConverters.html#custom_converters15"));
insDoc(aux2, gLnk("R", "Static Java Method as Custom Converter", "__StaticJavaMethodAsCustomConverter.html#static_java_method_as_custom_converter16"));
insDoc(aux2, gLnk("R", "Custom Converter Class", "__CustomConverterClass.html#custom_converter_class17"));
insDoc(aux2, gLnk("R", "Class Level Custom Converter", "__ClassLevelCustomConverter.html#class_level_custom_converter18"));
insDoc(aux2, gLnk("R", "Custom Converter Search Algorithm", "__CustomConverterSearchAlgorithm.html#custom_converter_search_algorithm19"));
aux2 = insFld(aux1, gFld("Field mapping conditions", "__FieldMappingConditions.html#field_mapping_conditions20"));
insDoc(aux2, gLnk("R", "Static Java Method as Condition", "__StaticJavaMethodAsCondition.html#static_java_method_as_condition21"));
insDoc(aux2, gLnk("R", "Condition Class", "__ConditionClass.html#condition_class22"));
insDoc(aux2, gLnk("R", "Conditions Search Algorithm", "__ConditionsSearchAlgorithm.html#conditions_search_algorithm23"));
insDoc(aux1, gLnk("R", "Default values", "__DefaultValues.html#default_values24"));
insDoc(aux1, gLnk("R", "Empty source mapping", "__EmptySourceMapping.html#empty_source_mapping25"));
insDoc(aux1, gLnk("R", "Multi source mapping", "__MultiSourceMapping.html#multi_source_mapping26"));
aux2 = insFld(aux1, gFld("Index mapping", "__IndexMapping.html#index_mapping27"));
insDoc(aux2, gLnk("R", "Simple index", "__SimpleIndex.html#simple_index28"));
insDoc(aux2, gLnk("R", "Mapping to the end of collection", "__MappingToTheEndOfCollection.html#mapping_to_the_end_of_collection29"));
insDoc(aux2, gLnk("R", "Expression index", "__ExpressionIndex.html#expression_index30"));
insDoc(aux1, gLnk("R", "Collection item discriminator", "__CollectionItemDiscriminator.html#collection_item_discriminator31"));
aux2 = insFld(aux1, gFld("Deep mapping", "__DeepMapping.html#deep_mapping32"));
insDoc(aux2, gLnk("R", "Field type", "__FieldType.html#field_type33"));
insDoc(aux2, gLnk("R", "Type hints", "__TypeHints.html#type_hints34"));
insDoc(aux1, gLnk("R", "Configuration", "__Configuration.html#configuration35"));
insDoc(aux1, gLnk("R", "Configuration Priority", "__ConfigurationPriority.html#configuration_priority36"));
insDoc(aux1, gLnk("R", "Custom bean factories", "__CustomBeanFactories.html#custom_bean_factories37"));
insDoc(aux1, gLnk("R", "Create method", "__CreateMethod.html#create_method38"));
aux2 = insFld(aux1, gFld("Mapping inheritance", "__MappingInheritance.html#mapping_inheritance39"));
insDoc(aux2, gLnk("R", "Overriding", "__Overriding.html#overriding40"));
aux2 = insFld(aux1, gFld("Context based mapping", "__ContextBasedMapping.html#context_based_mapping41"));
insDoc(aux2, gLnk("R", "Mapping parameters", "__MappingParameters.html#mapping_parameters42"));
insDoc(aux2, gLnk("R", "Mapping ID", "__MappingID.html#mapping_id43"));
aux1 = insFld(foldersTree, gFld("Appendix A. Mapping bean fields", "__MappingBeanFields.html#appendix_a_mapping_bean_fields44"));
aux1 = insFld(foldersTree, gFld("Appendix B. ClassMappingConfiguration bean fields", "__ClassMappingConfigurationBeanFields.html#appendix_b_classmappingconfiguration_bean_fields45"));
aux1 = insFld(foldersTree, gFld("Appendix C. GlobalConfiguration bean fields", "__GlobalConfigurationBeanFields.html#appendix_c_globalconfiguration_bean_fields46"));
aux1 = insFld(foldersTree, gFld("Appendix D. Converter bean fields", "__ConverterBeanFields.html#appendix_d_converter_bean_fields47"));
aux1 = insFld(foldersTree, gFld("Appendix E. Date and Time format", "__DateAndTimeFormat.html#appendix_e_date_and_time_format48"));
