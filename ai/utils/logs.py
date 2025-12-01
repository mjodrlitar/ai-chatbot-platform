# here you can define your logs about status of AI
# also could be deleted if you will use 3rd-party modules

# but just keep things together:
# [  OK  ] - TEXT <also you can provide additional info>
# thats ok to have 3-4 levels of logging, for example:
#
# OK   - normal behavior
# INFO - status of the system 
# FAIL - the system is stopped by what?
# WARN - smth not okay here (like uncorrect settings of generation)

# use colors for recognizing types of errors by eye :)
# ok   - termColors.OKGREEN
# info - termColors.OKCYAN
# fail - termColors.FAIL
# warn - termColors.WARNING

# also log into the files (csv is recommended for analytics)
# for example
# type,text,date,statuscode,additional
# ok,server started,<ISO_DATE>,200,its okay